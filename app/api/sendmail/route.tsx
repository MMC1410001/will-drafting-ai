export const dynamic = "force-dynamic";

import nodemailer from "nodemailer";
import path from "path";
import { promises as fs } from "fs";
import { supabase } from "@/lib/supabase";

import { verifyEmail } from "@/lib/email-verification";

export async function POST(req: Request) {
  let emailLog: any = null;
  let emailLogData: any = null;
  
  try {
    const { to, subject, message, attachPlaybook = false, leadId, name, submissionType } = await req.json();


    // Verify email before sending (now enabled for all emails including consultation)
    console.log("🔍 Verifying email address:", to);
    const emailVerification = await verifyEmail(to);
    
    if (!emailVerification.isValid || !emailVerification.isDeliverable) {
      console.log("❌ Email verification failed:", emailVerification.reason);
      
      // Log as failed immediately
      emailLogData = {
        lead_id: leadId || null,
        to_email: to,
        template: attachPlaybook ? 'will_playbook' : 'consultation_booking',
        status: 'failed' as const,
        meta: {
          subject: subject,
          recipient_name: name || 'Unknown',
          has_attachment: attachPlaybook,
          email_type: attachPlaybook ? 'playbook' : 'consultation',
          submission_type: submissionType || (attachPlaybook ? 'guide' : 'consultation'),
          sent_via: 'quiz_completion',
          error_message: emailVerification.reason || 'Email verification failed',
          failed_at: new Date().toISOString(),
          verification_result: emailVerification
        },
        queued_at: new Date().toISOString(),
      };

      await supabase.from('email_sends').insert(emailLogData);
      
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: emailVerification.reason || "Invalid email address" 
        }), 
        { status: 400 }
      );
    }
    
    console.log("✅ Email verification passed:", emailVerification.confidence);

    // Determine email template type
    const template = attachPlaybook ? 'will_playbook' : 'consultation_booking';
    
    // Log email attempt in database
    emailLogData = {
      lead_id: leadId || null,
      to_email: to,
      template: template,
      status: 'queued' as const,
      meta: {
        subject: subject,
        recipient_name: name || 'Unknown',
        has_attachment: attachPlaybook,
        email_type: attachPlaybook ? 'playbook' : 'consultation',
        submission_type: submissionType || (attachPlaybook ? 'guide' : 'consultation'), // Track guide vs consultation
        sent_via: 'quiz_completion'
      },
      queued_at: new Date().toISOString(),
    };

    const { data: emailLogResult, error: logError } = await supabase
      .from('email_sends')
      .insert(emailLogData)
      .select()
      .single();
    
    emailLog = emailLogResult;

    if (logError) {
      console.error("⚠️ Failed to log email attempt:", logError);
    } else {
      console.log("📝 Email attempt logged with ID:", emailLog.id);
    }

    // Configure transporter (port 587 for firewall-friendly setup)
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false, // use STARTTLS
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    // Mail options base
    const mailOptions: any = {
      from: `"Acmewill.ai" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html: message, // Use message directly as it's already HTML formatted
    };

    // Only attach playbook if requested
    if (attachPlaybook) {
      try {
        const playbookPath = path.join(process.cwd(), "public", "files", "playbook.pdf");
        const playbookFile = await fs.readFile(playbookPath);
        mailOptions.attachments = [
          {
            filename: "Playbook.pdf",
            content: playbookFile,
          },
        ];
        console.log("📎 Playbook attachment added");
      } catch (fileError) {
        const fileErrorMessage = fileError instanceof Error ? fileError.message : "Unknown file error";
        console.error("⚠️ Could not attach playbook:", fileErrorMessage);
        // Continue without attachment rather than failing
      }
    }

    console.log("📧 Sending mail...");
    
    try {
      const info = await transporter.sendMail(mailOptions);
      console.log("✅ Email sent successfully to:", to);
      console.log("📧 SMTP Response:", info.response);
      
      // Check for bounce indicators in the response
      const response = info.response || '';
      const isBounced = response.includes('550') || 
                      response.includes('551') || 
                      response.includes('553') ||
                      response.includes('User unknown') ||
                      response.includes('No such user') ||
                      response.includes('Invalid recipient');

      if (isBounced) {
        console.log("⚠️ Email appears to have bounced:", response);
        
        // Update email log status to 'bounced'
        if (emailLog) {
          await supabase
            .from('email_sends')
            .update({
              status: 'bounced',
              updated_at: new Date().toISOString(),
              meta: {
                ...emailLog.meta,
                error_message: `Email bounced: ${response}`,
                failed_at: new Date().toISOString()
              }
            })
            .eq('id', emailLog.id);
          console.log("📝 Email log updated to 'bounced' status");
        }
        
        return new Response(
          JSON.stringify({ 
            success: false, 
            error: "Email address does not exist or is invalid" 
          }), 
          { status: 400 }
        );
      }

      // Update email log status to 'sent'
      if (emailLog) {
        await supabase
          .from('email_sends')
          .update({
            status: 'sent',
            sent_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            meta: {
              ...emailLog.meta,
              smtp_response: response
            }
          })
          .eq('id', emailLog.id);
        console.log("📝 Email log updated to 'sent' status");
      }
    } catch (smtpError) {
      console.error("❌ SMTP Error:", smtpError);
      
      // Analyze the SMTP error for specific failure reasons
      const errorMessage = smtpError instanceof Error ? smtpError.message : "SMTP error";
      const isInvalidRecipient = errorMessage.includes('550') || 
                                errorMessage.includes('User unknown') ||
                                errorMessage.includes('No such user') ||
                                errorMessage.includes('Invalid recipient') ||
                                errorMessage.includes('does not exist');

      const status = isInvalidRecipient ? 'bounced' : 'failed';
      
      if (emailLog) {
        await supabase
          .from('email_sends')
          .update({
            status: status,
            updated_at: new Date().toISOString(),
            meta: {
              ...emailLog.meta,
              error_message: errorMessage,
              failed_at: new Date().toISOString()
            }
          })
          .eq('id', emailLog.id);
        console.log(`📝 Email log updated to '${status}' status`);
      }
      
      throw smtpError; // Re-throw to be caught by outer catch block
    }

    return new Response(JSON.stringify({ success: true, message: "Email sent!" }), {
      status: 200,
    });
  } catch (error) {
    console.error("❌ Error sending email:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to send email";
    console.error("❌ Error details:", errorMessage);

    // Update email log status to 'failed' if we have the log
    if (emailLog) {
      await supabase
        .from('email_sends')
        .update({
          status: 'failed',
          updated_at: new Date().toISOString(),
          meta: {
            ...emailLogData.meta,
            error_message: errorMessage,
            failed_at: new Date().toISOString()
          }
        })
        .eq('id', emailLog.id);
      console.log("📝 Email log updated to 'failed' status");
    }

    return new Response(
      JSON.stringify({ 
        success: false, 
        error: errorMessage 
      }), 
      {
        status: 500,
      }
    );
  }
}