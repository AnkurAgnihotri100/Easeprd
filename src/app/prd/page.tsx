"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnalysisResult } from "@/lib/types";
import { generatePrdMarkdown } from "@/lib/prd-generator";
import { ArrowLeft, Copy, Check } from "lucide-react";

export default function PrdPage() {
    const router = useRouter();
    const [markdown, setMarkdown] = useState("");
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem("analysisResult");
        if (stored) {
            const data: AnalysisResult = JSON.parse(stored);
            setMarkdown(generatePrdMarkdown(data));
        } else {
            router.push("/upload");
        }
    }, [router]);

    const handleCopy = () => {
        navigator.clipboard.writeText(markdown);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (!markdown) return <div className="container" style={{ paddingTop: "2rem" }}>Generating PRD...</div>;

    return (
        <div className="container" style={{ paddingBottom: "4rem" }}>
            <header style={{ padding: "2rem 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <button
                    onClick={() => router.push("/dashboard")}
                    className="btn btn-outline"
                >
                    <ArrowLeft size={16} style={{ marginRight: "0.5rem" }} /> Back to Dashboard
                </button>
                <button
                    className="btn btn-primary"
                    onClick={handleCopy}
                >
                    {copied ? <Check size={18} style={{ marginRight: "0.5rem" }} /> : <Copy size={18} style={{ marginRight: "0.5rem" }} />}
                    {copied ? "Copied!" : "Copy Markdown"}
                </button>
            </header>

            <main className="card" style={{ maxWidth: "800px", margin: "0 auto", padding: "3rem" }}>
                <pre style={{ whiteSpace: "pre-wrap", fontFamily: "monospace", fontSize: "0.9rem", color: "var(--color-text-primary)" }}>
                    {markdown}
                </pre>
            </main>
        </div>
    );
}
