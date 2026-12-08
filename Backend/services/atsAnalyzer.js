const { PDFParse } = require("pdf-parse");
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function analyzeResume(req, res) {
  try {
    // 1. Check PDF
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a PDF resume",
      });
    }

    // 2. Get Job Description
    const jobDescription = req.body.jobDescription || "";

    if (!jobDescription.trim()) {
      return res.status(400).json({
        message: "Please enter a job description",
      });
    }

    // 3. Extract text from PDF
    const parser = new PDFParse({
      data: req.file.buffer,
    });

    const result = await parser.getText();

    await parser.destroy();

    const resumeText = result.text;

    console.log("Resume text extracted");

    // 4. Send Resume + JD to Gemini
    const prompt = `
You are an expert ATS resume analyzer.

Analyze the resume against the given job description.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

Give an ATS analysis.

Return ONLY valid JSON in this exact format:

{
  "overallScore": 0,
  "breakdown": {
    "formatting": 0,
    "keywordMatch": 0,
    "skillsMatch": 0,
    "grammar": 0,
    "sections": 0
  },
  "matchedKeywords": [],
  "missingKeywords": [],
  "strengths": [],
  "weaknesses": [],
  "suggestions": []
}

Rules:

1. overallScore must be between 0 and 100.
2. Every breakdown score must be between 0 and 100.
3. matchedKeywords should contain important job-description keywords found in the resume.
4. missingKeywords should contain important JD keywords missing from the resume.
5. Give practical suggestions based on the actual resume.
6. Never tell the user to claim a skill they do not have.
7. Suggestions should be specific to this resume and job description.
8. Keep suggestions concise.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    // 5. Gemini response
    const text = response.text;

    console.log("Gemini response received");

    // 6. Convert JSON string into JavaScript object
    const analysis = JSON.parse(text);

    // 7. Send result to React
    res.json(analysis);
  } catch (error) {
    console.log("ATS ERROR:", error);

    res.status(500).json({
      message: "Something went wrong while analyzing resume",
    });
  }
}

module.exports = {
  analyzeResume,
};
