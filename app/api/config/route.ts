import { NextResponse } from "next/server";

export async function GET() {
  // Logic to determine the current holiday based on date
  const today = new Date();
  const month = today.getMonth() + 1; // 1-12
  const day = today.getDate();

  let theme = "none";

  // Example Logic:
  // Christmas: Dec 1 - Jan 7 (Extended for holiday season)
  if ((month === 12 && day >= 1) || (month === 1 && day <= 7)) {
    theme = "christmas";
  }
 
  return NextResponse.json({ theme }); 

  return NextResponse.json({ theme });
}
