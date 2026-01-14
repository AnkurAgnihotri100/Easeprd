"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnalysisResult } from "@/lib/types";
import { SentimentChart } from "@/components/SentimentChart";
import { PainPointCard } from "@/components/PainPointCard";
import { FeatureTable } from "@/components/FeatureTable";
import { Lightbulb, FileText, ArrowLeft } from "lucide-react";

export default function DashboardPage() {
    const router = useRouter();
    const [data, setData] = useState<AnalysisResult | null>(null);

    useEffect(() => {
        const stored = localStorage.getItem("analysisResult");
        if (stored) {
            setData(JSON.parse(stored));
        } else {
            router.push("/upload");
        }
    }, [router]);

    if (!data) return <div className="container" style={{ paddingTop: "2rem" }}>Loading Dashboard...</div>;

    return (
        <div className="container" style={{ paddingBottom: "4rem" }}>
            <header style={{ padding: "2rem 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                    <button
                        onClick={() => router.push("/upload")}
                        className="btn btn-outline"
                        style={{ marginBottom: "1rem", padding: "0.5rem" }}
                    >
                        <ArrowLeft size={16} style={{ marginRight: "0.5rem" }} /> Back
                    </button>
                    <h1>Analysis Dashboard</h1>
                    <p className="text-muted">Insights generated from your feedback</p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={() => router.push("/prd")}
                >
                    <FileText size={18} style={{ marginRight: "0.5rem" }} />
                    Generate PRD
                </button>
            </header>

            {/* Overview Section */}
            <section style={{ marginBottom: "3rem" }}>
                <h2 style={{ fontSize: "1.25rem", marginBottom: "1rem" }}>Sentiment Overview</h2>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "2rem" }}>
                    <div className="card">
                        <SentimentChart
                            positive={data.sentiment.positive}
                            neutral={data.sentiment.neutral}
                            negative={data.sentiment.negative}
                        />
                    </div>
                    <div className="card" style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                        <h3 style={{ fontSize: "1.1rem", marginBottom: "1rem", display: "flex", alignItems: "center" }}>
                            <Lightbulb size={20} style={{ color: "var(--color-warning)", marginRight: "0.5rem" }} />
                            Key Insights
                        </h3>
                        <ul style={{ paddingLeft: "1.5rem" }}>
                            {data.insights.map((insight, idx) => (
                                <li key={idx} style={{ marginBottom: "0.75rem" }}>{insight}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Pain Points Section */}
            <section style={{ marginBottom: "3rem" }}>
                <h2 style={{ fontSize: "1.25rem", marginBottom: "1rem" }}>Top Pain Points</h2>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1.5rem" }}>
                    {/* In a real app we might grid these responsive. For MVP showing top 3. */}
                    {data.painPoints.map((pp) => (
                        <PainPointCard key={pp.id} painPoint={pp} />
                    ))}
                </div>
            </section>

            {/* Comparison / Feature Priority */}
            <section>
                <h2 style={{ fontSize: "1.25rem", marginBottom: "1rem" }}>Feature Opportunities</h2>
                <FeatureTable features={data.features} />
            </section>
        </div>
    );
}
