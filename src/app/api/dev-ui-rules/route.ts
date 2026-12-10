import fs from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import {
  DEFAULT_CASE_STUDY_UI_RULES,
  sanitizeCaseStudyUiRules,
} from "@/lib/case-study-ui-rules";

export const runtime = "nodejs";

const RULES_FILE_PATH = path.join(
  process.cwd(),
  "src",
  "data",
  "case-study-ui-rules.json"
);

function devOnlyGuard() {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not available" }, { status: 404 });
  }
  return null;
}

export async function GET() {
  const blocked = devOnlyGuard();
  if (blocked) return blocked;

  try {
    const raw = await fs.readFile(RULES_FILE_PATH, "utf-8");
    const parsed = sanitizeCaseStudyUiRules(JSON.parse(raw));
    return NextResponse.json({ rules: parsed });
  } catch {
    return NextResponse.json({ rules: DEFAULT_CASE_STUDY_UI_RULES });
  }
}

export async function POST(request: NextRequest) {
  const blocked = devOnlyGuard();
  if (blocked) return blocked;

  try {
    const body = (await request.json()) as { rules?: unknown };
    const sanitized = sanitizeCaseStudyUiRules(body?.rules ?? body);
    await fs.writeFile(
      RULES_FILE_PATH,
      `${JSON.stringify(sanitized, null, 2)}\n`,
      "utf-8"
    );
    return NextResponse.json({ ok: true, rules: sanitized });
  } catch {
    return NextResponse.json({ error: "Invalid UI rules payload" }, { status: 400 });
  }
}
