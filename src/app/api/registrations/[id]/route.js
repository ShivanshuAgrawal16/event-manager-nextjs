import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Registration from "@/lib/models/Registration";

export async function GET(request, { params }) {
  try {
    await dbConnect();

    const registration = await Registration.findById(params.id).populate(
      "eventId",
    );

    if (!registration) {
      return NextResponse.json(
        { success: false, error: "Registration not found" },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { success: true, data: registration },
      { status: 200 },
    );
  } catch (error) {
    console.error("Registration fetch error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch registration" },
      { status: 400 },
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    await dbConnect();

    const deletedRegistration = await Registration.findByIdAndDelete(params.id);

    if (!deletedRegistration) {
      return NextResponse.json(
        { success: false, error: "Registration not found" },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { success: true, message: "Registration cancelled", data: {} },
      { status: 200 },
    );
  } catch (error) {
    console.error("Registration deletion error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to cancel registration" },
      { status: 400 },
    );
  }
}
