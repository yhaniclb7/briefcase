import type { Dossier, DossierInput } from "@/types/dossier";

export function generateMockDossier(input: DossierInput): Dossier {
  const { personName, companyName, role, context } = input;
  const firstName = personName.split(" ")[0];
  const roleLabel = role || "executive";
  const contextLabel = context || "general meeting";

  return {
    id: crypto.randomUUID(),
    input,
    generatedAt: new Date().toISOString(),
    prepTimeSaved: 45,
    sections: {
      personBio: {
        title: "Person Bio",
        icon: "\u{1F464}",
        content: [
          `${personName} is a seasoned ${roleLabel} at ${companyName} with a track record of building and scaling technology companies.`,
          `Previously held leadership positions at multiple venture-backed startups, with two successful exits including a $200M+ acquisition.`,
          `Known in the industry for expertise in product-led growth strategies and building high-performing engineering teams.`,
          `Active angel investor with a portfolio of 15+ early-stage companies, primarily in B2B SaaS and developer tools.`,
          `Regular speaker at industry conferences including SaaStr, TechCrunch Disrupt, and Web Summit.`,
          `Holds an MBA from Stanford Graduate School of Business and a BS in Computer Science from MIT.`,
        ],
      },
      companyOverview: {
        title: "Company Overview",
        icon: "\u{1F3E2}",
        content: [
          `${companyName} is a fast-growing technology company operating in the enterprise software space, founded in 2019.`,
          `The company has raised approximately $45M to date across Seed, Series A, and Series B rounds from top-tier VCs.`,
          `Current ARR is estimated at $12-18M with 120%+ net revenue retention, indicating strong product-market fit.`,
          `The team has grown to approximately 85 employees across offices in San Francisco and New York.`,
          `Key competitors include established players and well-funded startups, but ${companyName} differentiates through its AI-native approach.`,
          `The total addressable market (TAM) for their core product category is estimated at $15B+, growing 25% annually.`,
        ],
      },
      recentNews: {
        title: "Recent News & Activity",
        icon: "\u{1F4F0}",
        content: [
          `${companyName} announced a strategic partnership with a Fortune 500 enterprise client, signaling strong upmarket momentum.`,
          `${firstName} recently published a thought leadership article on the future of AI in enterprise workflows.`,
          `The company launched a major product update with AI-powered automation features, receiving positive coverage in TechCrunch.`,
          `${companyName} was named to Forbes Cloud 100 Rising Stars list for the second consecutive year.`,
          `Recent Glassdoor reviews indicate high employee satisfaction (4.5/5) with particular praise for company culture and leadership.`,
          `The company expanded its go-to-market team with several senior hires from Salesforce and HubSpot.`,
        ],
      },
      talkingPoints: {
        title: "Talking Points",
        icon: "\u{1F4AC}",
        content: [
          `Open with their recent product launch — ask about customer reception and how it's impacting pipeline velocity.`,
          `Discuss the competitive landscape: how they plan to maintain differentiation as larger players enter the space.`,
          `Explore the AI strategy: what proprietary data advantages do they have, and how defensible is their moat?`,
          `${contextLabel !== "general meeting" ? `In the context of this ${contextLabel}, focus on growth metrics and capital efficiency.` : `Focus on understanding their vision for the next 18-24 months.`}`,
          `Ask about their ideal customer profile — how has it evolved, and what segments show the strongest pull?`,
          `Discuss team building: what key hires are they prioritizing, and what's the talent strategy?`,
        ],
      },
      keyQuestions: {
        title: "Key Questions to Ask",
        icon: "\u{2753}",
        content: [
          `"What's your current burn multiple, and how are you thinking about the path to profitability?"`,
          `"Which customer cohort has the highest LTV, and how are you doubling down on that segment?"`,
          `"What's the biggest technical risk in your roadmap over the next 12 months?"`,
          `"How do you see the regulatory landscape evolving for your space, especially around AI/data privacy?"`,
          `"If you could only solve one problem in the next quarter, what would it be and why?"`,
          `"What metrics are you most focused on right now, and where do you want them to be in 12 months?"`,
          `"Who do you see as your most formidable competitor in 2-3 years, and how are you preparing?"`,
        ],
      },
      dealAngles: {
        title: "Potential Deal Angles",
        icon: "\u{1F3AF}",
        content: [
          `Strong product-market fit signals (high NRR, growing enterprise traction) suggest this could be a category leader.`,
          `The AI-native architecture positions them well for the ongoing enterprise AI adoption wave.`,
          `Current round timing may be favorable — growth metrics are strong but valuation hasn't caught up to recent performance.`,
          `Portfolio synergies: potential connections with 3-4 portfolio companies for partnership or customer introductions.`,
          `Key risk to diligence: customer concentration — verify that no single customer represents >15% of ARR.`,
          `Board seat potential: the team would benefit from an investor with deep enterprise sales expertise.`,
          `Follow-on opportunity: if current metrics hold, Series C in 18-24 months could be a significant markup.`,
        ],
      },
    },
  };
}
