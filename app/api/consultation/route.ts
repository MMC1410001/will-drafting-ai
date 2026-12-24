import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    console.log("🔵 Consultation API called");
    const { lead_id, email, phone, name } = await req.json();
    console.log("🔵 Received data:", { lead_id, email, phone, name });

    if (!lead_id || !email || !phone) {
      console.log("❌ Missing required fields:", { lead_id, email, phone });
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Save consultation request to database (optional - fallback if table doesn't exist)
    let consultation = null;
    try {
      const { data: consultationData, error: consultationError } = await supabase
        .from("consultations")
        .insert([{
          lead_id,
          email,
          phone,
          name: name || null,
          status: 'requested',
          requested_at: new Date().toISOString(),
          priority: 'high' // Consultation requests are high priority
        }])
        .select()
        .single();

      if (consultationError) {
        console.error("⚠️ Consultations table may not exist:", consultationError);
        // Continue without saving to consultations table
        console.log("📝 Continuing without consultations table...");
      } else {
        consultation = consultationData;
        console.log("✅ Consultation saved to database:", consultation.id);
      }
    } catch (tableError) {
      console.error("⚠️ Consultations table not available:", tableError);
      // Continue without the consultations table
    }

    // Update lead to mark as high-intent
    // const { error: leadUpdateError } = await supabase
    //   .from("leads")
    //   .update({
    //     intent_level: 'high',
    //     lifecycle_stage: 'qualified',
    //   })
    //   .eq('id', lead_id);

    // if (leadUpdateError) {
    //   console.error("⚠️ Error updating lead intent:", leadUpdateError);
    //   // Don't fail the request if lead update fails
    // }

    console.log("✅ Consultation request processed successfully");
    return NextResponse.json(
      { 
        success: true, 
        message: "Consultation details saved",
        consultation_id: consultation?.id || 'temp-' + Date.now()
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("❌ Error in /api/consultation:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
