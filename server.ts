/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  app.use(express.json());
  const PORT = 3000;

  // Lazy-initialize Gemini API key safely
  let ai: GoogleGenAI | null = null;
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini API client successfully initialized.");
  } else {
    console.log("No GEMINI_API_KEY detected. Running with local analytics fallback only.");
  }

  // API Routes for Intelligence Center
  app.post("/api/gemini/generate", async (req, res) => {
    try {
      const { 
        candidateName, 
        currentCompany, 
        currentTitle, 
        targetRole, 
        customPrompt,
        context 
      } = req.body;

      if (!ai) {
        return res.status(400).json({ error: "Gemini API key is not configured in Secrets." });
      }

      const prompt = `
你是一名极其专业、高深、精通中国大模型算力与财经运作痛点的顶级合伙猎头（Executive headhunter）。你的语气极为体面、知性、老练。
你需要根据阿里巴巴财经线的最新合并，帮我们写一封深度游说与建联邀约信（Outreach Letter）。

邀约主旨：
- 候选人姓名：${candidateName}
- 当前企业：${currentCompany}
- 当前职位：${currentTitle}
- 阿里目标业务与岗位：${targetRole}
- 阿里业务最新重组合并变化：${context}
- Recruiter特殊指令倾向：${customPrompt || "强调阿里 Token Foundry 事业部是由集团 CEO 吴泳铭总直接扁平化领导，且属于核心算力财政支配特区。"}

语言表达细化要求：
1. 请完全用中文简体书写。整封信用词高级且极富针对性，要体现你对 GPU 服务器折旧、大模型预训练算力 ROI、多模态视频（如视频生成模型 Happy Horse、世界物理仿真模型 Happy Oyster）大成本核算与折旧等高壁垒名词的内行理解。
2. 规避任何苍白的网络广告词或俗气的推销调。直击该人可能由于合并重组、财务总盘拉锯造成的心理痒点。
3. 强调 Token Foundry 在整个阿里 ATH (Alibaba Token Hub) 重组后，其优先级位列第一，由集团CEO直辖，项目预算资金实力极其恢弘。
4. 结尾得体，建议在下周抽空 15 分钟线上闭门品茗或电话粗谈。
5. 排版优美舒展，请勿包含模板占位符，署名请直接署为“阿里巴巴 财经人才情报组”。
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
      });

      const generatedText = response.text || "";
      res.json({ text: generatedText });
    } catch (err: any) {
      console.error("Gemini API error inside server:", err);
      res.status(500).json({ error: err?.message || "Internal server error" });
    }
  });

  // Vite development server / production server middleware routing
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production build delivery
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Ali Finance Intelligence Server successfully listening on http://localhost:${PORT}`);
  });
}

startServer();
