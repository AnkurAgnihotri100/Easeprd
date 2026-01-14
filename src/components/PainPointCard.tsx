import { PainPoint } from "@/lib/types";
import { MessageSquare, AlertCircle } from "lucide-react";

interface PainPointCardProps {
    painPoint: PainPoint;
}

export function PainPointCard({ painPoint }: PainPointCardProps) {
    return (
        <div className="card" style={{ marginBottom: "1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                <div>
                    <h3 style={{ fontSize: "1.1rem", marginBottom: "0.25rem", display: "flex", alignItems: "center" }}>
                        <AlertCircle size={18} style={{ color: "var(--color-danger)", marginRight: "0.5rem" }} />
                        {painPoint.title}
                    </h3>
                    <p className="text-muted text-sm">Impacts {painPoint.impactScore}% of users</p>
                </div>
                <div
                    style={{
                        backgroundColor: "rgba(239, 68, 68, 0.1)",
                        color: "var(--color-danger)",
                        padding: "0.25rem 0.75rem",
                        borderRadius: "1rem",
                        fontSize: "0.875rem",
                        fontWeight: 600
                    }}
                >
                    High Priority
                </div>
            </div>

            <div style={{ backgroundColor: "var(--color-bg)", padding: "1rem", borderRadius: "var(--radius)" }}>
                <p style={{ fontSize: "0.875rem", fontWeight: 500, marginBottom: "0.5rem", color: "var(--color-text-secondary)" }}>
                    User Voices:
                </p>
                <ul style={{ listStyle: "none", paddingLeft: 0 }}>
                    {painPoint.quotes.map((quote, idx) => (
                        <li key={idx} style={{ marginBottom: "0.5rem", display: "flex", alignItems: "start" }}>
                            <MessageSquare size={14} style={{ marginRight: "0.5rem", marginTop: "0.25rem", flexShrink: 0 }} />
                            <span style={{ fontStyle: "italic", fontSize: "0.9rem" }}>"{quote}"</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
