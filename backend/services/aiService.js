const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const VALID_PRIORITIES = ["Hot", "Warm", "Cold"];
const VALID_CATEGORIES = ["Individual", "Corporate", "Partnership", "Other"];

// Used when the AI call fails, so the lead is still saved
const buildFallback = (lead) => {
    const firstName = (lead.name || "there").trim().split(" ")[0];
    return {
        priority: "Warm",
        category: "Individual",
        followUpMessage: `Hi ${firstName}, thanks for reaching out! We've received your enquiry and will get back to you shortly with the details.`,
        aiGenerated: false
    };
};

const analyzeLead = async (lead) => {
    try {
        const firstName = (lead.name || "").trim().split(" ")[0];

        const prompt = `
You are an AI sales assistant for a small fitness business that offers
personal training plans, monthly plans and corporate wellness plans.

Analyze this customer lead:

Customer Name: ${lead.name}
Lead Source: ${lead.source}
Customer Requirement: "${lead.requirement}"

Tasks:

1. Priority:
   - Hot: clear intent to buy, a timeline (e.g. "next week", "in 3 months for an event"), a group/team, or a business opportunity.
   - Warm: interested but vague or still gathering information (e.g. only asking about prices).
   - Cold: just browsing, no timeline, "maybe later".

2. Category:
   - Individual: personal fitness for one person.
   - Corporate: a company or office team.
   - Partnership: a business wanting to collaborate or resell/offer the service to its members.
   - Other: anything else.

3. WhatsApp follow-up message (2-3 short lines):
   - Greet using the first name only: "${firstName}".
   - Refer to the lead's specific need.
   - Friendly and professional, matching the priority (Hot = suggest a quick call or next step, Cold = light, no pressure).
   - Do NOT invent prices, discounts, offers or promises.
   - No emojis overload (one at most).

Return ONLY valid JSON in exactly this format:

{
    "priority": "Hot",
    "category": "Individual",
    "followUpMessage": "message text"
}
`;

        const response = await ai.models.generateContent({
            model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
            contents: prompt,
            config: { responseMimeType: "application/json" }
        });

        let resultText = response.text.trim();

        // Backup: remove Markdown code fences if the model adds them
        resultText = resultText
            .replace(/^```json\s*/i, "")
            .replace(/^```\s*/i, "")
            .replace(/\s*```$/, "");

        const result = JSON.parse(resultText);

        if (!VALID_PRIORITIES.includes(result.priority)) {
            throw new Error("Invalid AI priority returned.");
        }

        if (!VALID_CATEGORIES.includes(result.category)) {
            throw new Error("Invalid AI category returned.");
        }

        if (
            typeof result.followUpMessage !== "string" ||
            !result.followUpMessage.trim()
        ) {
            throw new Error("Invalid AI follow-up message.");
        }

        return {
            priority: result.priority,
            category: result.category,
            followUpMessage: result.followUpMessage.trim(),
            aiGenerated: true
        };

    } catch (error) {
        console.error("Gemini AI Error:", error.message);
        return buildFallback(lead);
    }
};

module.exports = analyzeLead;