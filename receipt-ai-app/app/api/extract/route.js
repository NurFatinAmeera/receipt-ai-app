import { GoogleGenAI } from "@google/genai";

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get("receipt");

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const prompt = `
Extract the following receipt information from this image:
- merchantName
- date
- totalAmount
- currency

Return only valid JSON in this format:
{
  "merchantName": "",
  "date": "",
  "totalAmount": "",
  "currency": ""
}
`;
    await new Promise((resolve) => setTimeout(resolve, 2000));
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: [
        {
          inlineData: {
            mimeType: file.type,
            data: buffer.toString("base64"),
          },
        },
        {
          text: prompt,
        },
      ],
    });

    let text = response.text;
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();

    return Response.json(JSON.parse(text));
  } catch (error) {
    console.error(error);

    return Response.json({
      merchantName: "Demo Merchant",
      date: "2026-05-04",
      totalAmount: "29.90",
      currency: "MYR",
      error: "Fallback demo response",
    });
  }
}