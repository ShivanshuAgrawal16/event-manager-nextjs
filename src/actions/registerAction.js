"use server";

import dbConnect from "@/lib/dbConnect";
import Registration from "@/lib/models/Registration";
import { revalidatePath } from "next/cache";

export async function registerForEvent(formData) {
  await dbConnect();

  const eventId = formData.get("eventId");
  const studentName = formData.get("studentName");
  const contactEmail = formData.get("contactEmail");

  try {
    await Registration.create({ eventId, studentName, contactEmail });

    // Trigger SSR re-fetch on the dashboard
    revalidatePath("/dashboard");

    return { success: true, message: "Successfully registered!" };
  } catch (error) {
    console.error("Registration Error:", error);
    return {
      success: false,
      message: "Registration failed. Please try again.",
    };
  }
}
