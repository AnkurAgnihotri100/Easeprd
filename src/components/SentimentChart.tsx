"use client";

import "@/lib/chart-setup";
import { Doughnut } from "react-chartjs-2";

interface SentimentChartProps {
    positive: number;
    neutral: number;
    negative: number;
}

export function SentimentChart({ positive, neutral, negative }: SentimentChartProps) {
    const data = {
        labels: ["Positive", "Neutral", "Negative"],
        datasets: [
            {
                data: [positive, neutral, negative],
                backgroundColor: [
                    "#10b981", // Success Green
                    "#9ca3af", // Neutral Gray
                    "#ef4444", // Danger Red
                ],
                borderWidth: 0,
                hoverOffset: 4,
            },
        ],
    };

    const options = {
        cutout: "70%",
        plugins: {
            legend: {
                position: "bottom" as const,
                labels: {
                    usePointStyle: true,
                    boxWidth: 8,
                },
            },
        },
        maintainAspectRatio: false,
    };

    return (
        <div style={{ height: "200px", width: "100%", position: "relative" }}>
            <Doughnut data={data} options={options} />
            <div
                style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -60%)",
                    textAlign: "center",
                }}
            >
                <span style={{ fontSize: "2rem", fontWeight: "bold" }}>
                    {positive + neutral + negative > 0 ? positive + neutral + negative : 0}%
                </span>
                <br />
                <span style={{ fontSize: "0.8rem", color: "var(--color-text-secondary)" }}>Analyzed</span>
                {/* Wait, the props are percentages? Or counts? The user flow mock said % overall sentiment.
            The prop names imply percentages if they sum to 100.
            But let's assume they are percentages.
            Actually, the center text usually shows "Total" count or "Score".
            If props are percentages, sum is 100. 
            I'll put "Sentiment" as label.
        */}
            </div>
        </div>
    );
}
