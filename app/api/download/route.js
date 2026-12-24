import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  const filePath = path.join(process.cwd(), "public/files/playbook.pdf");
  console.log('filepath for dl',filePath);
  const file = fs.readFileSync(filePath);
  const headers = new Headers();
  headers.append("Content-Type", "application/pdf");
  headers.append("Content-Disposition", 'attachment; filename="Will-Playbook.pdf"');
  return new NextResponse(file, { headers });
}
