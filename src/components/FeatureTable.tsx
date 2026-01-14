import { FeatureRequest } from "@/lib/types";

interface FeatureTableProps {
    features: FeatureRequest[];
}

export function FeatureTable({ features }: FeatureTableProps) {
    return (
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                <thead style={{ backgroundColor: "var(--color-bg)" }}>
                    <tr>
                        <th style={{ padding: "1rem", fontSize: "0.875rem", fontWeight: 600, color: "var(--color-text-secondary)" }}>Feature Idea</th>
                        <th style={{ padding: "1rem", fontSize: "0.875rem", fontWeight: 600, color: "var(--color-text-secondary)" }}>Priority</th>
                        <th style={{ padding: "1rem", fontSize: "0.875rem", fontWeight: 600, color: "var(--color-text-secondary)" }}>Rationale</th>
                    </tr>
                </thead>
                <tbody>
                    {features.map((feature, idx) => (
                        <tr key={feature.id} style={{ borderTop: "1px solid var(--color-border)" }}>
                            <td style={{ padding: "1rem", fontWeight: 500 }}>{feature.title}</td>
                            <td style={{ padding: "1rem" }}>
                                <span
                                    style={{
                                        padding: "0.25rem 0.5rem",
                                        borderRadius: "0.25rem",
                                        fontSize: "0.75rem",
                                        fontWeight: 600,
                                        backgroundColor: feature.priority === "P0" ? "rgba(239, 68, 68, 0.1)" : feature.priority === "P1" ? "rgba(245, 158, 11, 0.1)" : "rgba(16, 185, 129, 0.1)",
                                        color: feature.priority === "P0" ? "var(--color-danger)" : feature.priority === "P1" ? "var(--color-warning)" : "var(--color-success)",
                                    }}
                                >
                                    {feature.priority}
                                </span>
                            </td>
                            <td style={{ padding: "1rem", fontSize: "0.9rem", color: "var(--color-text-secondary)" }}>{feature.rationale}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
