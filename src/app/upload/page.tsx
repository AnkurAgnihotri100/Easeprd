"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation"; // Correct import for App Router
import { FileUpload } from "@/components/FileUpload";
import { TextInput } from "@/components/TextInput";
import { FileText, Type, ArrowRight, Loader2 } from "lucide-react";
import { FeedbackItem } from "@/lib/types";

export default function UploadPage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [mode, setMode] = useState<"file" | "text">("file");
    const [textInput, setTextInput] = useState("");
    const [csvData, setCsvData] = useState<any[]>([]);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    if (status === "loading") return <div>Loading...</div>;
    if (status === "unauthenticated") {
        router.push("/login");
        return null;
    }

    const handleAnalyze = async () => {
        setIsAnalyzing(true);
        let feedbackToAnalyze: FeedbackItem[] = [];

        if (mode === "text") {
            // Split text by newlines for simplicity in MVP
            feedbackToAnalyze = textInput
                .split("\n")
                .filter((line) => line.trim().length > 0)
                .map((line, idx) => ({
                    id: `text-${idx}`,
                    text: line,
                    source: "manual-paste",
                }));
        } else {
            // Map CSV data
            feedbackToAnalyze = csvData.map((row, idx) => ({
                id: `csv-${idx}`,
                text: row.Review || row.text || row.review || JSON.stringify(row), // Try to find text column
                date: row.Date || row.date,
                rating: row.Rating || row.rating,
                source: "csv-upload"
            }));
        }

        if (feedbackToAnalyze.length === 0) {
            alert("Please provide some feedback to analyze.");
            setIsAnalyzing(false);
            return;
        }

        try {
            const res = await fetch("/api/analyze", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ feedback: feedbackToAnalyze }),
            });

            if (res.ok) {
                // In a real app, store result in context/state management or pass via URL/ID
                // For MVP, we can store in localStorage or just navigate
                // Let's assume the API returns the ID or data
                const data = await res.json();
                localStorage.setItem("analysisResult", JSON.stringify(data)); // Simple persistence for MVP
                router.push("/dashboard");
            } else {
                alert("Analysis failed. Please try again.");
            }
        } catch (e) {
            console.error(e);
            alert("An error occurred.");
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="container" style={{ paddingTop: "4rem", paddingBottom: "4rem" }}>
            <div style={{ maxWidth: "800px", margin: "0 auto" }}>
                <h1 style={{ marginBottom: "0.5rem" }}>Upload User Feedback</h1>
                <p className="text-muted" style={{ marginBottom: "2rem" }}>
                    Import your feedback to generate instant actionable insights.
                </p>

                {/* Tabs */}
                <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem" }}>
                    <button
                        className={`btn ${mode === "file" ? "btn-primary" : "btn-outline"}`}
                        onClick={() => setMode("file")}
                    >
                        <FileText size={18} style={{ marginRight: "0.5rem" }} />
                        File Upload (CSV)
                    </button>
                    <button
                        className={`btn ${mode === "text" ? "btn-primary" : "btn-outline"}`}
                        onClick={() => setMode("text")}
                    >
                        <Type size={18} style={{ marginRight: "0.5rem" }} />
                        Paste Text
                    </button>
                </div>

                {/* Content */}
                <div className="card" style={{ marginBottom: "2rem", minHeight: "400px" }}>
                    {mode === "file" ? (
                        <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: "1rem" }}>
                            <FileUpload onDataLoaded={setCsvData} />
                            {csvData.length > 0 && (
                                <div style={{ marginTop: "1rem" }}>
                                    <p style={{ color: "var(--color-success)", fontWeight: 500 }}>
                                        {csvData.length} rows loaded successfully.
                                    </p>
                                </div>
                            )}
                        </div>
                    ) : (
                        <TextInput
                            value={textInput}
                            onChange={setTextInput}
                            placeholder="Paste reviews, survey responses, or feedback here from Google Forms, App Store, etc."
                        />
                    )}

                    <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "2rem" }}>
                        <button
                            className="btn btn-primary"
                            style={{ padding: "0.75rem 1.5rem", fontSize: "1rem" }}
                            onClick={handleAnalyze}
                            disabled={isAnalyzing}
                        >
                            {isAnalyzing ? (
                                <>
                                    <Loader2 className="animate-spin" size={20} style={{ marginRight: "0.5rem" }} />
                                    Analyzing...
                                </>
                            ) : (
                                <>
                                    Analyze Feedback
                                    <ArrowRight size={20} style={{ marginLeft: "0.5rem" }} />
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
