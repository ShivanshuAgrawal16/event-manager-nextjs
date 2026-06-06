import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Registration from "@/lib/models/Registration";

export async function GET(request) {
  try {
    await dbConnect();

    // Optional query parameters for filtering
    const { searchParams } = new URL(request.url);
    const eventId = searchParams.get("eventId");
    const email = searchParams.get("email");

    let query = {};

    if (eventId) {
      query.eventId = eventId;
    }

    if (email) {
      query.contactEmail = email;
    }

    const registrations = await Registration.find(query)
      .populate("eventId")
      .sort({ createdAt: -1 });

    return NextResponse.json(
      { success: true, data: registrations },
      { status: 200 },
    );
  } catch (error) {
    console.error("Registration fetch error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch registrations" },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();

    const { eventId, studentName, contactEmail } = body;

    if (!eventId || !studentName || !contactEmail) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 },
      );
    }

    const newRegistration = await Registration.create({
      eventId,
      studentName,
      contactEmail,
    });

    return NextResponse.json(
      { success: true, data: newRegistration },
      { status: 201 },
    );
  } catch (error) {
    console.error("Registration creation error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 },
    );
  }
}
