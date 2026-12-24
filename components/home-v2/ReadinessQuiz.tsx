"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  getOrCreateLead,
  submitSurvey,
  updateLeadEmail,
  queueEmail,
} from "@/lib/lead-tracking";
import type { Lead } from "@/lib/types/database";
import { useToast } from "@/hooks/use-toast";
// Note: Using simplified survey format - see lib/simple-survey-analytics.ts for utilities

type QuestionOption = {
  label: string;
  value: string;
};

type Question = {
  id: number;
  question: string;
  options: QuestionOption[];
  multiSelect?: boolean;
  maxSelections?: number;
};

const questions: Question[] = [
  {
    id: 1,
    question: "How would you describe your current life chapter?",
    options: [
      { label: "Single", value: "early_career" },
      { label: "Married / in a relationship", value: "married" },
      { label: "Managing kids & family", value: "family" },
      {
        label: "Planning independently (divorced / widowed)",
        value: "independent",
      },
      { label: "Nearing or already retired", value: "retirement" },
    ],
  },
  {
    id: 2,
    question: "What best captures your financial story today?",
    options: [
      { label: "I’m just getting organized", value: "saving" },
      { label: "I plan and save consciously", value: "investing" },
      { label: "I invest to grow my wealth", value: "property_owner" },
      {
        label: "I focus on wealth preservation and legacy",
        value: "business_owner",
      },
    ],
  },
  {
    id: 3,
    question: "Tell us about your family setup",
    multiSelect: true,
    maxSelections: 4,
    options: [
      { label: "Parents", value: "parents" },
      { label: "Spouse / Partner", value: "spouse" },
      { label: "Children", value: "children" },
      { label: "Siblings", value: "siblings" },
      { label: "No dependents", value: "none" },
    ],
  },
  {
    id: 4,
    question: "Have you taken a moment to plan what happens to what you’ve built?",
    options: [
      { label: "All set", value: "yes" },
      { label: "In progress", value: "considering" },
      { label: "Not yet started", value: "not_yet" },
      { label: "Haven’t really thought about it", value: "never" },
    ],
  },
  {
    id: 5,
    question: "How would you like to continue your estate planning?",
    options: [],
  },
];

export default function ReadinessQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string | string[]>>({});
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [multiSelectedOptions, setMultiSelectedOptions] = useState<string[]>(
    []
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittingType, setSubmittingType] = useState<
    "guide" | "consultation" | null
  >(null);

  // Debug state changes
  useEffect(() => {
    console.log("🔍 State change - isComplete:", isComplete, "isSubmitting:", isSubmitting, "submittingType:", submittingType);
  }, [isComplete, isSubmitting, submittingType]);
  const [lead, setLead] = useState<Lead | null>(null);
  // Consultation form state removed - now handled directly
  const [emailError, setEmailError] = useState("");

  useEffect(() => {
    const initLead = async () => {
      const currentLead = await getOrCreateLead();
      setLead(currentLead);

      if (currentLead) {
        // Event tracking removed
      }
    };

    initLead();
  }, []);

  const { toast } = useToast();

  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const isValidPhone = (phone: string) => {
    // Accept 10-digit numbers, optionally with leading + and spaces/dashes removed
    const digitsOnly = phone.replace(/[^\d]/g, "");
    return /^\d{10}$/.test(digitsOnly);
  };

  const isValidName = (name: string) => {
    // Name should contain only letters, spaces, and common name characters
    // Minimum 2 characters, maximum 50 characters
    const nameRegex = /^[a-zA-Z\s.''-]{2,50}$/;
    return nameRegex.test(name.trim());
  };

  const handleOptionSelect = async (value: string) => {
    setSelectedOption(value);

    const newAnswers = { ...answers, [questions[currentStep].id]: value };
    setAnswers(newAnswers);

    setTimeout(() => {
      setSelectedOption(null);

      if (currentStep < questions.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        setIsComplete(true);
      }
    }, 300);
  };

  const handleMultiOptionToggle = (value: string) => {
    const currentQuestion = questions[currentStep];

    if (value === "none") {
      setMultiSelectedOptions(["none"]);
    } else {
      const filtered = multiSelectedOptions.filter((v) => v !== "none");

      if (filtered.includes(value)) {
        setMultiSelectedOptions(filtered.filter((v) => v !== value));
      } else {
        const maxSelections = currentQuestion.maxSelections || 4;
        if (filtered.length < maxSelections) {
          setMultiSelectedOptions([...filtered, value]);
        }
      }
    }
  };

  const handleMultiSelectNext = () => {
    if (multiSelectedOptions.length === 0) return;

    const newAnswers = {
      ...answers,
      [questions[currentStep].id]: multiSelectedOptions,
    };
    setAnswers(newAnswers);

    setTimeout(() => {
      setMultiSelectedOptions([]);

      if (currentStep < questions.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        setIsComplete(true);
      }
    }, 300);
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setSelectedOption(null);
      setMultiSelectedOptions([]);
    }
  };

  const submitSurveyData = async (
    answersToSubmit: Record<number, string | string[]>,
    emailProvided: boolean = false,
    emailValue: string = "",
    nameValue: string = "",
    mobileValue: string = "",
    submissionTypeValue: "guide" | "consultation" = "guide"
  ) => {
    if (!lead) return;

    try {
      console.log("Saving quiz results for lead:", lead.id);

      await updateLeadEmail(
        lead.id,
        emailValue,
        mobileValue,
        nameValue,
        submissionTypeValue
      );
      const dependentsAnswer = answersToSubmit[3];
      const dependentsArray = Array.isArray(dependentsAnswer)
        ? dependentsAnswer
        : [dependentsAnswer];

      // Create simplified survey data format
      const simplifiedResponses = questions.slice(0, 4).map((question) => {
        const answer = answersToSubmit[question.id];
        let answerText = "";

        if (Array.isArray(answer)) {
          // Multiple choice - get labels for each selected value
          answerText = answer
            .map((value) => {
              const option = question.options.find(
                (opt) => opt.value === value
              );
              return option?.label || value;
            })
            .join(", ");
        } else if (answer) {
          // Single choice - get label for selected value
          const option = question.options.find((opt) => opt.value === answer);
          answerText = option?.label || answer;
        }

        return {
          question_id: question.id,
          question: question.question,
          answer: answerText,
        };
      });

      const surveyData = {
        lead_id: lead.id,
        life_stage: answersToSubmit[1] as string,
        finance_stage: answersToSubmit[2] as string,
        dependents: dependentsArray,
        awareness: answersToSubmit[4] as string,
        questions_and_answers: {
          submission_type: submissionTypeValue,
          user_details: {
            name: nameValue,
            email: emailValue,
            mobile: mobileValue,
          },
          responses: simplifiedResponses,
          submitted_at: new Date().toISOString(),
        },
      };

      await submitSurvey(surveyData);

      if (submissionTypeValue === "guide" && emailProvided && emailValue) {
        const baseUrl =
          process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
        const downloadLink = `${baseUrl}/api/download`;
        //console.log('url', downloadLink);
        //const downloadLink = `https://api.example.com/api/download`;
        // await queueEmail(lead.id, emailValue, 'will_playbook');
        fetch("/api/sendmail", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            to: emailValue,
            name: nameValue,
            subject: "Your Will-Drafting Playbook from Acmewill.ai",
            attachPlaybook: true, // Attach playbook for guide emails
            leadId: lead.id, // Pass lead ID for email tracking
            submissionType: submissionTypeValue, // Pass submission type (guide/consultation)
            message: `
 <div style="font-family: 'Segoe UI', Arial, sans-serif; background-color: #f7f9fa; padding: 0; margin: 0;">
  <div style="max-width: 600px; margin: 30px auto; background-color: #ffffff; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">

    <!-- Header -->
    <div style="background-color: #23323B; color: #ffffff; text-align: center; padding: 25px 10px;">
      <h1 style="margin: 0; font-size: 22px; font-weight: 600; letter-spacing: 0.5px;">
        Acmewill.ai
      </h1>
    </div>

    <!-- Body -->
    <div style="padding: 30px 25px;">
      <h2 style="color: #23323B; text-align: center; margin-bottom: 15px;">Your Will-Drafting Playbook</h2>

      <p style="color: #4a4a4a; font-size: 15px; line-height: 1.6;">
        Hi ${nameValue},
        <br/><br/>
        Thank you for sharing your details with Acmewill.ai. We are glad to help you secure your family’s future. We’re excited to guide you through the process of securing your family’s future.
        <br/><br/>
        Your Will Drafting Playbook is ready..
      </p>

      <!-- Button -->
      <div style="text-align: center; margin: 25px 0;">
        <a href="${downloadLink}" target="_blank" rel="noopener noreferrer"
   style="background-color: #23323B; color: #ffffff; padding: 12px 28px; border-radius: 6px; text-decoration: none; font-weight: 600; display: inline-block;">
   Download Your Playbook
</a>
      </div>

      <p style="color: #4a4a4a; font-size: 14px; line-height: 1.6;">
        If you have any questions or need personalised guidance, feel free to reply to this email <a href="mailto:user@example.com" style="color: #23323B; text-decoration: underline;">user@example.com</a> 
        <br/><br/>
        Warm regards,  
        <br/><b style="color: #23323B;">Team Acmewill.ai</b>
      </p>
    </div>

    <!-- Footer -->
    <div style="background-color: #f1f5f9; text-align: center; padding: 15px; font-size: 12px; color: #6b7280;">
      © 2025 Acmewill.ai — All rights reserved.
    </div>
  </div>
</div>
    `,
          }),
        }).catch(error => console.error("Error sending guide email:", error));
      }

      // Event tracking removed

      console.log("✅ Survey data submitted successfully:", surveyData);
    } catch (error) {
      console.error("❌ Error saving quiz results:", error);
    }
  };

  const handleSubmission = async (type: "guide" | "consultation") => {
    // Check if lead exists, if not try to create one
    let currentLead = lead;
    if (!currentLead) {
      console.log("⚠️ No lead found, attempting to create one...");
      currentLead = await getOrCreateLead();
      if (currentLead) {
        setLead(currentLead);
      }
    }
    
    if (
      submittingType !== null ||
      isSubmitting ||
      !currentLead ||
      !name ||
      !email ||
      !mobile
    ) {
      console.log("❌ Submission blocked:", { 
        submittingType, 
        isSubmitting, 
        hasLead: !!currentLead, 
        hasName: !!name, 
        hasEmail: !!email, 
        hasMobile: !!mobile 
      });
      return;
    }

    if (!isValidName(name)) {
      toast({
        title: "Invalid Name",
        description: "Please enter a valid name (2-50 characters, letters only).",
        variant: "destructive",
      });
      return;
    }

    if (!isValidEmail(email)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    if (!isValidPhone(mobile)) {
      toast({
        title: "Invalid Phone Number",
        description: "Please enter a valid 10-digit mobile number.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    setSubmittingType(type);

    const updatedAnswers = { ...answers, [5]: type };
    setAnswers(updatedAnswers);

    try {
      console.log("🚀 Starting submission process for type:", type);
      
      if (type === "consultation") {
        // For consultation: save to consultation API and send consultation email
        console.log("🟡 Processing consultation booking...");

        const response = await fetch("/api/consultation", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            lead_id: currentLead.id,
            email: email,
            phone: mobile,
          }),
        });

        console.log("🔵 Consultation response status:", response.status);
        const result = await response.json();
        console.log("🟢 Consultation response:", result);

        if (response.ok) {
          console.log(
            "✅ Consultation success — sending consultation email..."
          );

          // Send consultation email (NO attachment)
          fetch("/api/sendmail", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              to: email,
              name: name,
              subject: "Your Consultation with Acmewill.ai Legal Expert",
              attachPlaybook: false, // NO attachment for consultation
              leadId: currentLead.id, // Pass lead ID for email tracking
              submissionType: type, // Pass submission type (guide/consultation)
              message: `
<div style="font-family: 'Segoe UI', Arial, sans-serif; background-color: #f7f9fa; padding: 0; margin: 0;">
  <div style="max-width: 600px; margin: 30px auto; background-color: #ffffff; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
    <div style="background-color: #23323B; color: #ffffff; text-align: center; padding: 25px 10px;">
      <h1 style="margin: 0; font-size: 22px; font-weight: 600; letter-spacing: 0.5px;">Acmewill.ai</h1>
    </div>
    <div style="padding: 30px 25px;">
      <h2 style="color: #23323B; text-align: center; margin-bottom: 15px;">Consultation Scheduled</h2>
        Hi ${name},
        <br/><br/>
        Thank you for choosing Acmewill.ai for your estate planning needs. Our team of legal experts is here to guide you through the process of creating a comprehensive will that protects your family's future.
        <br/><br/>
        We'll be reaching out to you at ${mobile} to schedule your consultation and discuss your specific requirements.
      </p>
      <p style="color: #4a4a4a; font-size: 14px; line-height: 1.6;">
        If you have any immediate questions, feel free to reply to this email <a href="mailto:user@example.com" style="color: #23323B; text-decoration: underline;">user@example.com</a>
        <br/><br/>
        Warm regards,
        <br/><b style="color: #23323B;">Team Acmewill.ai</b>
      </p>
    </div>
    <div style="background-color: #f1f5f9; text-align: center; padding: 15px; font-size: 12px; color: #6b7280;">
      © 2025 Acmewill.ai — All rights reserved.
    </div>
  </div>
</div>
              `,
            }),
          }).catch(error => console.error("Error sending consultation email:", error));
        }
      }
      // Save survey data - only send playbook email for "guide" type
      console.log("💾 Saving survey data for type:", type);
      if (type === "guide") {
        await submitSurveyData(updatedAnswers, true, email, name, mobile, type);
      } else {
        // For consultation, save survey data with user details but don't send playbook email
        await submitSurveyData(updatedAnswers, true, email, name, mobile, type);
      }
      
      console.log("✅ Survey data saved, setting completion state");
      
      // Force a small delay to ensure all async operations complete
      setTimeout(() => {
        // Temporarily disable scroll restoration
        if ('scrollRestoration' in history) {
          history.scrollRestoration = 'manual';
        }
        
        setIsComplete(true);
        console.log("🎯 Completion state set to true");
        
        // Re-enable scroll restoration after a brief delay
        setTimeout(() => {
          if ('scrollRestoration' in history) {
            history.scrollRestoration = 'auto';
          }
        }, 500);
      }, 100);
      
    } catch (error) {
      console.error("❌ Error in submission process:", error);
      
      // Show error toast
      toast({
        title: "Submission Error",
        description: "There was an issue processing your request. Please try again.",
        variant: "destructive",
      });
      
    } finally {
      console.log("🔄 Cleaning up submission state");
      setIsSubmitting(false);
      setSubmittingType(null);
    }
  };

  //   const handleConsultationSubmit = async () => {
  //     // This function is no longer used - consultation is handled in handleSubmission
  //     console.log("⚠️ handleConsultationSubmit is deprecated - use handleSubmission instead");
  //     return;

  //     try {
  //       const response = await fetch("/api/consultation", {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify({
  //           lead_id: lead.id,
  //           email: consultationEmail,
  //           phone: consultationPhone,
  //         }),
  //       });

  //       console.log("🔵 Consultation response status:", response.status);
  //       const result = await response.json();
  //       console.log("🟢 Consultation response:", result);

  //       if (response.ok) {
  //         console.log(
  //           "✅ Consultation success — sending email and submitting survey..."
  //         );
  //         // Name not provided in consultation form, using placeholder
  //         const firstName = name || "there";

  //         console.log("📧 Attempting to send consultation email to:", consultationEmail);

  //         try {
  //           const emailResponse = await fetch("/api/sendmail", {
  //             method: "POST",
  //             headers: { "Content-Type": "application/json" },
  //             body: JSON.stringify({
  //               to: consultationEmail,
  //               name: firstName,
  //               subject: "Your Consultation with Acmewill.ai Legal Expert",
  //               attachPlaybook: false, // Don't attach playbook for consultation emails
  //               message: `
  // <div style="font-family: 'Segoe UI', Arial, sans-serif; background-color: #f7f9fa; padding: 0; margin: 0;">
  //   <div style="max-width: 600px; margin: 30px auto; background-color: #ffffff; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">

  //     <!-- Header -->
  //     <div style="background-color: #23323B; color: #ffffff; text-align: center; padding: 25px 10px;">
  //       <h1 style="margin: 0; font-size: 22px; font-weight: 600; letter-spacing: 0.5px;">
  //         Acmewill.ai
  //       </h1>
  //     </div>

  //     <!-- Body -->
  //     <div style="padding: 30px 25px;">
  //       <h2 style="color: #23323B; text-align: center; margin-bottom: 15px;">Consultation Scheduled</h2>

  //       <p style="color: #4a4a4a; font-size: 15px; line-height: 1.6;">
  //         <strong>Thanks, ${firstName}. Our legal expert will contact you soon to walk you through your will plan and next steps.</strong>
  //         <br/><br/>
  //         Hi ${firstName},
  //         <br/><br/>
  //         Thank you for choosing Acmewill.ai for your estate planning needs. Our team of legal experts is here to guide you through the process of creating a comprehensive will that protects your family's future.
  //         <br/><br/>
  //         We'll be reaching out to you shortly at ${consultationPhone} to schedule your consultation and discuss your specific requirements.
  //       </p>

  //       <p style="color: #4a4a4a; font-size: 14px; line-height: 1.6;">
  //         If you have any immediate questions, feel free to reply to this email.
  //         <br/><br/>
  //         Warm regards,
  //         <br/><b style="color: #23323B;">Team Acmewill.ai</b>
  //       </p>
  //     </div>

  //     <!-- Footer -->
  //     <div style="background-color: #f1f5f9; text-align: center; padding: 15px; font-size: 12px; color: #6b7280;">
  //       © 2025 Acmewill.ai — All rights reserved.
  //     </div>
  //   </div>
  // </div>
  //               `,
  //             }),
  //           });

  //           console.log("📧 Email response status:", emailResponse.status);
  //           const emailResult = await emailResponse.json();
  //           console.log("📧 Email response:", emailResult);

  //           if (!emailResponse.ok) {
  //             console.error("⚠️ Email sending failed:", emailResult);
  //             // Don't fail the entire process if email fails
  //             console.log("⚠️ Continuing despite email failure...");
  //           } else {
  //             console.log("✅ Consultation email sent successfully!");
  //           }
  //         } catch (emailError) {
  //           console.error("❌ Email sending error:", emailError);
  //           // Don't fail the entire process if email fails
  //           console.log("⚠️ Continuing despite email error...");
  //         }

  //         await submitSurveyData(answers, true, consultationEmail);

  //         setConsultationMessage(
  //           "Thanks for giving us your information! We'll be in touch soon."
  //         );

  //         console.log("🕒 Showing thank-you message then redirecting...");
  //         setTimeout(() => {
  //           console.log("🎯 Moving to complete screen...");
  //           setShowConsultationForm(false); // hide consultation form
  //           setIsComplete(true); // show thank-you message
  //         }, 1000);
  //       } else {
  //         setConsultationMessage(result.error || "❌ Something went wrong!");
  //         console.error("🚨 Consultation error:", result);
  //       }
  //     } catch (error) {
  //       console.error("❌ Error submitting consultation form:", error);
  //       setConsultationMessage(
  //         "⚠️ Couldn’t connect to the server. Try again later."
  //       );
  //     }
  //   };

  const handleBlogClick = () => {
    window.location.href = "/blogs";
  };

  // Personalized message based on life stage
  const lifeStageMessages: Record<string, { headline: string; body: string }> =
    {
      early_career: {
        headline: "You’re ahead of most in planning your legacy.",
        body: `You’ve started early while most are just building their future, you’re already protecting it. 
    We’ve sent you your Will Drafting Checklist to make it easy to get started.`,
      },
      married: {
        headline: "You’re ahead of most in planning your legacy.",
        body: `You’ve taken a step many couples delay securing what you’re building together. 
    We’ve sent you your Will Drafting Checklist to make it easy to get started.`,
      },
      family: {
        headline: "You’re ahead of most in planning your legacy.",
        body: `You’re ensuring your family’s future is organized and protected. 
    We’ve sent you your Will Drafting Checklist to make it easy to get started.`,
      },
      independent: {
        headline: "You’re ahead of most in planning your legacy.",
        body: `You’ve made a strong, thoughtful choice to protect your wishes on your own terms. 
    We’ve sent you your Will Drafting Checklist to make it easy to get started.`,
      },
      retirement: {
        headline: "You’re ahead of most in planning your legacy.",
        body: `You’ve turned a lifetime of work into lasting security for those you love. 
    We’ve sent you your Will Drafting Checklist to make it easy to get started.`,
      },
    };

  // Consultation form removed - now handled directly in handleSubmission

  if (isComplete) {
    // Add this constant ABOVE this block in your component:
    // (you can keep it outside the render return)
    const lifeStageMessages: Record<
      string,
      { headline: string; body: string }
    > = {
      early_career: {
        headline: "You’re ahead of most in planning your legacy.",
        body: `You’ve started early while most are just building their future you’re already protecting it.`,
      },
      married: {
        headline: "You’re ahead of most in planning your legacy.",
        body: `You’ve taken a step many couples delay securing what you’re building together.`,
      },
      family: {
        headline: "You’re ahead of most in planning your legacy.",
        body: `You’re ensuring your family’s future is organized and protected.`,
      },
      independent: {
        headline: "You’re ahead of most in planning your legacy.",
        body: `You’ve made a strong, thoughtful choice to protect your wishes on your own terms.`,
      },
      retirement: {
        headline: "You’re ahead of most in planning your legacy.",
        body: `You’ve turned a lifetime of work into lasting security for those you love.`,
      },
    };

    const lifeStage = answers[1] as keyof typeof lifeStageMessages;
    const personalized = lifeStageMessages[lifeStage];

    return (
      <section id="completion" className="w-full py-16 md:py-20 bg-[#F8FAFC]">
        <div className="max-w-[600px] mx-auto px-6">
          <div
            className="bg-white rounded-2xl p-8 md:p-12 text-center animate-fade-in"
            style={{ boxShadow: "0 4px 16px rgba(0, 0, 0, 0.06)" }}
          >
            {/* <div className="text-6xl mb-6">✅</div> */}
            {/* <h3 className="text-2xl md:text-3xl font-serif text-[#111418] mb-4">
              {personalized.headline}
            </h3> */}
            <p className="text-[#5B6673] text-lg mb-8 leading-relaxed">
              {answers[5] === "guide" && (
                <>
                  {/* ✅ Personalized life stage message inserted here */}
                  {personalized && (
                    <>
                      {/* <span className="block text-xl text-[#0E2A47] font-semibold mb-2">
                        {personalized.headline}
                      </span> */}
                      {/* <span className="block mb-4 text-[#5B6673] leading-relaxed">
                        {personalized.body}
                      </span> */}
                      <h2 className="block text-h4 text-[#0E2A47] font-semibold mb-3">
                        Great, {name || "there"}.
                      </h2>
                      {/* <span>
                        {personalized.body}
                      </span> */}
                      <span className="block mb-3">
                        Your Will-Drafting Playbook is ready. We’ve also sent it
                        to <strong>{email || "your email"}</strong>
                      </span>
                    </>
                  )}
                  {/* ✅ Keep the original sentence intact */}
                </>
              )}
              {answers[5] === "consultation" && (
                <>
                  {personalized && (
                    <>
                      <h2 className="block text-h4 text-[#0E2A47] font-semibold mb-3">
                        Thanks, {name || "there"}.
                      </h2>
                      <span className="block text-[#5B6673] text-lg leading-relaxed">
                        Our legal expert will contact you soon to walk you
                        through your will plan and next steps.
                      </span>
                    </>
                  )}
                </>
              )}
            </p>

            <Button
              onClick={handleBlogClick}
              className="bg-[#0E2A47] text-white hover:bg-[#0E2A47]/90 px-8 py-6 text-base"
            >
              Explore Estate Planning Articles
            </Button>
          </div>
        </div>
      </section>
    );
  }

  const currentQuestion = questions[currentStep];

  return (
    <section id="readiness" className="w-full py-16 md:py-20 bg-[#F8FAFC]">
      <div className="max-w-[700px] mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="text-h2 font-serif font-semibold text-[#111418] mb-4">
            Tell us your story, we're listening
          </h2>
          <p className="text-[#5B6673] text-base"></p>
        </div>

        <div className="flex justify-center gap-2 mb-10">
          {questions.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-400 ${
                index === currentStep
                  ? "w-8 bg-[#0E2A47]"
                  : index < currentStep
                  ? "w-2 bg-[#0E2A47]"
                  : "w-2 bg-[#0E2A47]/20"
              }`}
            ></div>
          ))}
        </div>

        <div
          className="bg-white rounded-2xl p-8 md:p-10 mb-6 animate-slide-in"
          style={{ boxShadow: "0 4px 16px rgba(0, 0, 0, 0.06)" }}
        >
          <h3 className="text-h4 font-serif font-semibold text-[#111418] mb-8 text-center leading-tight">
            {currentQuestion.question}
          </h3>

          {currentQuestion.id < 5 ? (
            <>
              {currentQuestion.multiSelect && (
                <p className="text-sm text-[#5B6673] mb-4 text-center">
                  Select all that apply (up to{" "}
                  {currentQuestion.maxSelections || 4})
                </p>
              )}

              <div className="space-y-3">
                {currentQuestion.options.map((option) => {
                  const isMultiSelect = currentQuestion.multiSelect;
                  const isSelected = isMultiSelect
                    ? multiSelectedOptions.includes(option.value)
                    : selectedOption === option.value;

                  return (
                    <button
                      key={option.value}
                      onClick={() =>
                        isMultiSelect
                          ? handleMultiOptionToggle(option.value)
                          : handleOptionSelect(option.value)
                      }
                      disabled={!isMultiSelect && selectedOption !== null}
                      className={`w-full text-left px-6 py-4 rounded-2xl border-2 transition-all duration-300 ${
                        isSelected
                          ? "border-[#0E2A47] bg-[#0E2A47]/5"
                          : "border-[#E8E9EA] bg-white hover:border-[#0E2A47]/40 hover:bg-[#F8FAFC]"
                      }`}
                      style={{
                        boxShadow: isSelected
                          ? "0 2px 8px rgba(14, 42, 71, 0.15)"
                          : "none",
                      }}
                    >
                      <span className="text-body text-[#111418] flex items-center">
                        {isMultiSelect && (
                          <span
                            className={`mr-3 w-5 h-5 rounded border-2 flex items-center justify-center ${
                              isSelected
                                ? "border-[#0E2A47] bg-[#0E2A47]"
                                : "border-[#E8E9EA]"
                            }`}
                          >
                            {isSelected && (
                              <svg
                                width="12"
                                height="10"
                                viewBox="0 0 12 10"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M1 5L4.5 8.5L11 1"
                                  stroke="white"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                />
                              </svg>
                            )}
                          </span>
                        )}
                        {option.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex justify-center gap-3">
                {currentStep > 0 && (
                  <Button
                    variant="ghost"
                    onClick={handleBack}
                    disabled={selectedOption !== null}
                    className="text-[#5B6673] hover:text-[#0E2A47]"
                  >
                    ← Back
                  </Button>
                )}

                {currentQuestion.multiSelect &&
                  multiSelectedOptions.length > 0 && (
                    <Button
                      onClick={handleMultiSelectNext}
                      className="bg-[#0E2A47] text-white hover:bg-[#0E2A47]/90 px-8"
                    >
                      Next →
                    </Button>
                  )}
              </div>
            </>
          ) : (
            <div className="space-y-5">
              {/* <div>
                  {emailError && (
                    <p className="text-red-500 text-sm mt-1">{emailError}</p>
                  )}
                </div> */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <Input
                  type="text"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => {
                    // Allow only letters, spaces, and common name characters
                    const nameRegex = /^[a-zA-Z\s.''-]*$/;
                    const value = e.target.value;
                    if (nameRegex.test(value) || value === '') {
                      setName(value);
                    }
                  }}
                  className="text-black py-4 md:py-6"
                />
                <Input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => {
                    if (email && !isValidEmail(email)) {
                      toast({
                        title: "Invalid Email",
                        description: "Please enter a valid email address.",
                        variant: "destructive",
                      });
                    }
                  }}
                  className="text-black py-4 md:py-6"
                />
                <Input
                  type="tel"
                  placeholder="Mobile number"
                  value={mobile}
                  onChange={(e) => {
                    // Allow only digits and limit to 10 characters
                    const phoneRegex = /^[0-9]*$/;
                    const value = e.target.value;
                    if (phoneRegex.test(value) && value.length <= 10) {
                      setMobile(value);
                    }
                  }}
                  onBlur={() => {
                    if (mobile && !isValidPhone(mobile)) {
                      toast({
                        title: "Invalid Phone Number",
                        description:
                          "Please enter a valid 10-digit mobile number.",
                        variant: "destructive",
                      });
                    }
                  }}
                  className="text-black py-4 md:py-6"
                />
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
                  {/* Generate button now outline */}
                  <div>
                    <Button
                      onClick={() => handleSubmission("guide")}
                      disabled={
                        submittingType !== null || !name || !email || !mobile
                      }
                      variant="outline"
                      className="w-full py-4 md:py-6 text-sm md:text-base border-[#0E2A47] text-[#0E2A47] hover:bg-[#0E2A47]/5"
                    >
                      {submittingType === "guide"
                        ? "Submitting..."
                        : "Get Free Estate Plan"}
                    </Button>
                    <p className="mt-2 text-center text-sm text-[#5B6673]">
                      Will mail you the playbook
                    </p>
                  </div>

                  {/* Consultation button now dark */}
                  <div>
                    <Button
                      onClick={() => handleSubmission("consultation")}
                      disabled={
                        submittingType !== null || !name || !email || !mobile
                      }
                      className="w-full bg-[#0E2A47] text-white hover:bg-[#0E2A47]/90 py-4 md:py-6 text-sm md:text-base"
                    >
                      {submittingType === "consultation"
                        ? "Submitting..."
                        : "Book Lawyer Call ₹999"}
                    </Button>
                    <p className="mt-2 text-center text-sm text-[#5B6673]">
                      Pay after the consultation.
                    </p>
                  </div>
                </div>

                <div className="flex justify-center">
                  <Button
                    variant="ghost"
                    onClick={handleBack}
                    disabled={isSubmitting}
                    className="text-[#5B6673] hover:text-[#0E2A47]"
                  >
                    ← Back
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-slide-in {
          animation: slide-in 0.4s ease-out;
        }

        .animate-fade-in {
          animation: fade-in 0.4s ease-out;
        }
      `}</style>
    </section>
  );
}
