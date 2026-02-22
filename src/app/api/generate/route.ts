import { NextRequest, NextResponse } from "next/server";
import { generateMockDossier } from "@/lib/mock-dossier";
import type { DossierInput } from "@/types/dossier";

export async function POST(request: NextRequest) {
  try {
    const body: DossierInput = await request.json();

    if (!body.personName?.trim() || !body.companyName?.trim()) {
      return NextResponse.json(
        { error: "personName and companyName are required" },
        { status: 400 }
      );
    }

    // TODO: Replace with real AI API integration
    // When a real API key is available, this is where you would:
    // 1. Call /api/search to get web results for the person/company
    // 2. Send search results + input to an LLM (e.g. Claude, GPT) for synthesis
    // 3. Parse the structured response into Dossier format
    //
    // For now, we generate a realistic mock dossier.

    // Simulate processing time for realistic UX
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const dossier = generateMockDossier(body);

    return NextResponse.json(dossier);
  } catch {
    return NextResponse.json(
      { error: "Failed to generate dossier" },
      { status: 500 }
    );
  }
}
