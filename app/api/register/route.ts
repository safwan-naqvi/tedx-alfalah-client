import { NextResponse } from "next/server";

type RegisterPayload = {
  fullName?: string;
  email?: string;
  phone?: string;
  ageGroup?: string;
  city?: string;
  message?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let payload: RegisterPayload;

  try {
    payload = (await request.json()) as RegisterPayload;
  } catch {
    return NextResponse.json({ message: "Invalid payload." }, { status: 400 });
  }

  const fullName = payload.fullName?.trim() ?? "";
  const email = payload.email?.trim() ?? "";
  const ageGroup = payload.ageGroup?.trim() ?? "";

  if (!fullName || !email || !ageGroup) {
    return NextResponse.json(
      { message: "Full name, email and age group are required." },
      { status: 400 }
    );
  }

  if (!emailPattern.test(email)) {
    return NextResponse.json({ message: "Please provide a valid email." }, { status: 400 });
  }

  return NextResponse.json({
    success: true,
    message: "Registration received.",
    data: {
      fullName,
      email,
      ageGroup,
      receivedAt: new Date().toISOString(),
    },
  });
}
