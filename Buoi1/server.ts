import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // AI Circuit & Component Advisor endpoint
  app.post("/api/ai-consult", async (req, res) => {
    try {
      const { prompt } = req.body;
      if (!prompt || typeof prompt !== "string") {
        return res.status(400).json({ error: "Yêu cầu cung cấp câu hỏi hoặc ý tưởng dự án." });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.json({
          reply: "Dạ, hiện tại dịch vụ Tư vấn AI chưa cấu hình API Key, nhưng bộ phận kỹ thuật của Cửa Hàng Linh Kiện Điện Tử sẵn sàng hỗ trợ bạn qua Zalo/Hotline: 0988.123.456!"
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const systemInstruction = `Bạn là Chuyên gia Tư vấn Kỹ thuật Điện tử và Linh kiện của cửa hàng Linh Kiện Điện Tử Chính Hãng (ElectriTech Vietnam).
Nhiệm vụ: Tư vấn ngắn gọn, chuyên nghiệp, chính xác bằng tiếng Việt về các loại linh kiện (Arduino, ESP32, Raspberry Pi, cảm biến, module, IC, nguồn, điện trở...) cần thiết cho ý tưởng hoặc dự án của khách hàng.
Hãy trình bày kèm danh sách linh kiện nên mua với giá tham khảo hợp lý (bằng VND).`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const reply = response.text || "Rất tiếc, chưa thể phản hồi lúc này. Vui lòng thử lại sau.";
      return res.json({ reply });
    } catch (error: any) {
      console.error("AI consult error:", error);
      return res.status(500).json({
        reply: "Hệ thống đang bận. Bạn vui lòng gửi tin nhắn trực tiếp qua Zalo hoặc Hotline 0988.123.456 để được tư vấn nhé!"
      });
    }
  });

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
