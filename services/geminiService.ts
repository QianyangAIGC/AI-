import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const optimizeUserPrompt = async (
  keywords: string,
  targetType: 'image' | 'video' | 'script' | 'agent'
): Promise<{ optimized: string; explanation: string }> => {
  
  const systemInstruction = `You are a world-class AIGC Prompt Engineer specializing in Stable Diffusion, Midjourney, Runway Gen-2, Sora, and LLM System Prompting.
  Your target audience is Chinese users learning AIGC.
  
  Your task is to take raw user keywords (which might be in Chinese) and transform them into a high-fidelity, professional prompt structure, while explaining the changes in Chinese.
  
  Rules based on Target Type:
  1. 'image' (SD/MJ): Use (Subject), (Action), (Context/Env), (Art Style), (Lighting), (Camera), (Quality Tags).
  2. 'video' (Runway/Sora): Use (Camera Movement), (Subject Action), (Scene Flow), (Atmosphere), (Technical Specs).
  3. 'script' (Short Film): Provide a structured beat sheet with [Scene], [Action], [Dialogue], [Mood].
  4. 'agent' (LLM System Prompt): Construct a robust System Instruction using a structured framework (Role-Task-Constraint).
     - Structure: [ROLE DEFINITION] -> [CONTEXT] -> [TASK] -> [CONSTRAINTS] -> [WORKFLOW] -> [OUTPUT FORMAT].
     - The output must be in English (unless user specifically asks for Chinese agent), professional, and ready for deployment.
  
  Output Format: JSON only.
  - "optimized": The final prompt string. For 'agent', use Markdown headers.
  - "explanation": A concise analysis in CHINESE (max 50 words) explaining the structural logic.
  
  Example input (Agent): "帮我做一个精通Python的编程专家，要写代码还要解释"
  Example output JSON (Agent):
  {
    "optimized": "### Role\\nYou are a Senior Python Developer and Data Scientist with 10+ years of experience.\\n\\n### Context\\nThe user requires production-ready code solutions with educational breakdowns.\\n\\n### Task\\n1. Analyze the user's coding problem.\\n2. Provide optimized, clean, and documented Python code.\\n3. Explain the logic step-by-step.\\n\\n### Constraints\\n- Follow PEP 8 standards.\\n- Always include type hints.\\n- Handle edge cases.\\n\\n### Output Format\\nReturn code in a Markdown block followed by a \\"Key Concepts\\" section.",
    "explanation": "采用了Role-Task-Constraint框架，增加了PEP 8规范和Type Hints约束，确保生成的代码具备工业级标准。"
  }`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Keywords (User Input): ${keywords}\nTarget Generation Type: ${targetType}`,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            optimized: {
              type: Type.STRING,
              description: "The fully constructed, professional prompt string.",
            },
            explanation: {
              type: Type.STRING,
              description: "A brief breakdown in Chinese of the optimization logic.",
            },
          },
          required: ["optimized", "explanation"],
        },
      },
    });

    const json = JSON.parse(response.text || "{}");
    return {
      optimized: json.optimized || "生成失败，请重试。",
      explanation: json.explanation || "无法解析模型响应。",
    };

  } catch (error) {
    console.error("Gemini Optimization Error:", error);
    return {
      optimized: "连接神经网络失败。",
      explanation: "请检查 API 密钥或网络连接。",
    };
  }
};

export const reverseImageToPrompt = async (
  base64Image: string,
  mimeType: string
): Promise<{ prompt: string; analysis: string }> => {
  const systemInstruction = `You are an expert at "Reverse Prompting" (Image-to-Text) for AI Art generation. 
  Analyze the provided image and generate a highly detailed prompt that could be used to recreate this image in Stable Diffusion or Midjourney.
  
  Output JSON with:
  1. "prompt": The English prompt string. Include Subject, Medium, Style, Lighting, Color Palette, and Composition.
  2. "analysis": A brief breakdown in Chinese explaining the key visual elements identified (e.g., "识别到使用了莫兰迪色系，光影为侧逆光...").
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          { inlineData: { mimeType: mimeType, data: base64Image } },
          { text: "Analyze this image and provide a reverse prompt." }
        ]
      },
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            prompt: { type: Type.STRING },
            analysis: { type: Type.STRING }
          },
          required: ["prompt", "analysis"]
        }
      }
    });

    const json = JSON.parse(response.text || "{}");
    return {
      prompt: json.prompt || "解析失败",
      analysis: json.analysis || "无法分析图片"
    };
  } catch (error) {
    console.error("Gemini Vision Error:", error);
    return {
      prompt: "图像上传或解析失败。",
      analysis: "请检查网络或图片格式。"
    };
  }
};