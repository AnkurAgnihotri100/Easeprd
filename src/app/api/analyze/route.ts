import { NextResponse } from "next/server";
import { analyzeFeedback } from "@/lib/ai-service";
import { FeedbackItem } from "@/lib/types";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const feedback: FeedbackItem[] = body.feedback;

        if (!feedback || feedback.length === 0) {
            return NextResponse.json({ error: "No feedback provided" }, { status: 400 });
        }

        const result = await analyzeFeedback(feedback);

        return NextResponse.json(result);
    } catch (error) {
        console.error("Analysis Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
