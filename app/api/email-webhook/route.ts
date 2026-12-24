import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

// Webhook to handle email bounces and delivery failures
// This would be called by your email service provider (Gmail, SendGrid, etc.)
export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log("📧 Email webhook received:", body);

    // Handle different types of email events
    const { event, email, reason, timestamp } = body;

    if (!email) {
      return NextResponse.json({ error: "Email address required" }, { status: 400 });
    }

    let status: 'bounced' | 'failed' | 'delivered' = 'failed';
    let errorMessage = reason || 'Unknown error';

    switch (event) {
      case 'bounce':
      case 'bounced':
        status = 'bounced';
        errorMessage = reason || 'Email bounced - recipient does not exist';
        break;
      case 'delivered':
        status = 'delivered';
        break;
      case 'failed':
      case 'dropped':
        status = 'failed';
        break;
    }

    // Update email_sends table
    const { data, error } = await supabase
      .from('email_sends')
      .update({
        status: status,
        updated_at: new Date().toISOString(),
        meta: {
          webhook_event: event,
          bounce_reason: errorMessage,
          bounced_at: timestamp || new Date().toISOString()
        }
      })
      .eq('to_email', email)
      .eq('status', 'sent'); // Only update emails that were marked as sent

    if (error) {
      console.error("❌ Error updating email status:", error);
      return NextResponse.json({ error: "Database update failed" }, { status: 500 });
    }

    console.log(`✅ Updated email records to ${status} status`);

    return NextResponse.json({ 
      success: true, 
      message: `Email status updated to ${status}`
    });

  } catch (error) {
    console.error("❌ Error processing email webhook:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// GET endpoint for webhook verification (some services require this)
export async function GET(req: Request) {
  const url = new URL(req.url);
  const challenge = url.searchParams.get('challenge');
  
  if (challenge) {
    return new Response(challenge, { status: 200 });
  }
  
  return NextResponse.json({ message: "Email webhook endpoint" });
}