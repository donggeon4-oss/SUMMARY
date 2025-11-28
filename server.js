import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/generate", async (req, res) => {
  const { userInput, mode } = req.body;

  let prompt = "";

  if (mode === "summary") {
    prompt = `다음 내용을 5줄로 명확하게 요약해줘:\n\n${userInput}`;
  }

  if (mode === "email") {
    prompt = `다음 내용을 기반으로 프로페셔널 이메일 형태로 작성해줘:\n\n${userInput}`;
  }

  if (mode === "reply") {
    prompt = `다음 메시지에 대해 자연스럽고 공손한 답장을 작성해줘:\n\n${userInput}`;
  }

  if (mode === "report") {
    prompt = `아래 내용을 바탕으로 한 페이지 분량의 보고서를 작성해줘. 제목, 요약, 상세 내용, 결론 포함:\n\n${userInput}`;
  }

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 500
    });

    res.json({ result: response.choices[0].message.content });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "OpenAI 요청 오류" });
  }
});

app.use(express.static("public"));

app.listen(3000, () => console.log("Server running on port 3000"));
