import { AnalysisResult } from "./types";

export function generatePrdMarkdown(data: AnalysisResult): string {
    const topPainPoint = data.painPoints[0];
    const highPriorityFeatures = data.features.filter(f => f.priority === "P0" || f.priority === "P1");

    return `
# Product Requirement Document (PRD)
**Date:** ${new Date().toLocaleDateString()}
**Status:** Draft

## 1. Problem Statement
Users are experiencing significant friction due to **${topPainPoint.title.toLowerCase()}**. Analysis of ${data.sentiment.negative}% negative feedback indicates this is a critical blocker for adoption/retention.

**User Voice:**
> "${topPainPoint.quotes[0]}"

## 2. Target Audience
- Product Managers
- Startup Founders
- Growth Analysts

## 3. User Pain Points
| Issue | Impact |
|-------|--------|
${data.painPoints.map(pp => `| ${pp.title} | ${pp.impactScore}% Users |`).join("\n")}

## 4. Proposed Solution
Implement **${highPriorityFeatures[0]?.title || "Improvements"}** to directly address user frustrations. The solution should focus on simplicity and ease of use.

## 5. Key Features (Prioritized)
${highPriorityFeatures.map(f => `### ${f.title} (${f.priority})
- **Rationale:** ${f.rationale}
- **Addressed Pain Point:** ${data.painPoints.find(p => p.id === f.painPointId)?.title || "General Usability"}
`).join("\n")}

## 6. Success Metrics
- Reduce negative sentiment regarding ${topPainPoint.title} by 20%.
- Increase task completion rate by 15%.
- Improve overall customer satisfaction score (CSAT).

## 7. Open Questions
- What are the technical constraints for implementing ${highPriorityFeatures[0]?.title}?
- Do we need to support legacy data formats?
`;
}
