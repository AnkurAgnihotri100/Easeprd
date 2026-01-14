export interface FeedbackItem {
    id: string;
    text: string;
    date?: string;
    rating?: number;
    source?: string;
}

export interface AnalysisResult {
    sentiment: {
        positive: number;
        neutral: number;
        negative: number;
    };
    painPoints: PainPoint[];
    features: FeatureRequest[];
    insights: string[];
}

export interface PainPoint {
    id: string;
    title: string;
    impactScore: number; // percentage
    quotes: string[];
    sentimentBreakdown: { positive: number; neutral: number; negative: number };
}

export interface FeatureRequest {
    id: string;
    title: string;
    painPointId: string;
    priority: "P0" | "P1" | "P2";
    rationale: string;
}
