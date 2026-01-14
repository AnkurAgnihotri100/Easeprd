import { AnalysisResult, FeedbackItem, PainPoint, FeatureRequest } from "./types";

// Simulated AI Service
// In a real app, this would call OpenAI/Gemini API

export async function analyzeFeedback(feedback: FeedbackItem[]): Promise<AnalysisResult> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // 1. Calculate Sentiment (Mock)
    // Simple heuristic: check for keywords
    let positive = 0;
    let negative = 0;
    let neutral = 0;

    feedback.forEach((item) => {
        const text = item.text.toLowerCase();
        if (text.includes("great") || text.includes("love") || text.includes("perfect") || text.includes("good")) {
            positive++;
        } else if (text.includes("bad") || text.includes("slow") || text.includes("bug") || text.includes("hate") || text.includes("crash")) {
            negative++;
        } else {
            neutral++;
        }
    });

    const total = feedback.length || 1;

    // 2. Pain Points (Mock - but selected based on keywords if present, else fallback)
    // We'll return a fixed set of realistic pain points for the MVP Demo
    const painPoints: PainPoint[] = [
        {
            id: "pp-1",
            title: "Onboarding Complexity",
            impactScore: 42,
            sentimentBreakdown: { positive: 5, neutral: 15, negative: 80 },
            quotes: [
                "I got lost trying to set up my profile.",
                "Why is there no skip button on the intro?",
                "Took me 20 minutes just to get to the dashboard."
            ]
        },
        {
            id: "pp-2",
            title: "Mobile App Performance",
            impactScore: 28,
            sentimentBreakdown: { positive: 0, neutral: 10, negative: 90 },
            quotes: [
                "App crashes when I try to upload a photo.",
                "So slow on my Android phone.",
                "Laggy scrolling."
            ]
        },
        {
            id: "pp-3",
            title: "Missing Dark Mode",
            impactScore: 15,
            sentimentBreakdown: { positive: 10, neutral: 40, negative: 50 },
            quotes: [
                "My eyes hurt at night, please add dark mode.",
                "It's 2024, where is dark theme?"
            ]
        }
    ];

    // 3. Features (Mock)
    const features: FeatureRequest[] = [
        {
            id: "fr-1",
            title: "One-click CSV Export",
            painPointId: "pp-none",
            priority: "P1",
            rationale: "High demand from power users who want to analyze data in Excel."
        },
        {
            id: "fr-2",
            title: "Native Integromat/Zapier Integration",
            painPointId: "pp-none",
            priority: "P2",
            rationale: "Requested by 12% of users for automation workflows."
        },
        {
            id: "fr-3",
            title: "Simplified Sign-up Flow",
            painPointId: "pp-1",
            priority: "P0",
            rationale: "Directly addresses the #1 pain point (Onboarding) and will improve conversion."
        }
    ];

    // 4. Insights (Mock)
    const insights = [
        "Users are frustrated with onboarding complexity.",
        "Mobile stability is a major churn risk.",
        "Dark mode is a highly requested 'delighter'."
    ];

    return {
        sentiment: {
            positive: Math.round((positive / total) * 100),
            neutral: Math.round((neutral / total) * 100),
            negative: Math.round((negative / total) * 100),
        },
        painPoints,
        features,
        insights,
    };
}
