import cors from "cors";
import express from "express";
import axios from "axios";
import dotenv from "dotenv/config";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

const app = express();

const allowedOrigins = process.env.ALLOWED_ORIGINS
   ? process.env.ALLOWED_ORIGINS.split(",")
   : ["http://localhost:3000"];

app.use(helmet());
app.use(
   cors({
      origin: allowedOrigins,
      methods: ["GET", "POST"],
   }),
);

const limiter = rateLimit({
   windowMs: 15 * 60 * 1000,
   max: 100,
   standardHeaders: true,
   legacyHeaders: false,
});
app.use(limiter);

app.use(express.json({ limit: "1kb" }));

const apiUrl = "https://api.openai.com/v1/chat/completions";
const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
   console.error("OPENAI_API_KEY is not set. Exiting.");
   process.exit(1);
}

const MAX_MESSAGE_LENGTH = 2000;

app.post("/completion", async (req, res) => {
   const userMessage =
      typeof req.body.message === "string" ? req.body.message.trim() : "";

   if (!userMessage || userMessage.length > MAX_MESSAGE_LENGTH) {
      return res
         .status(400)
         .json({ error: "message is required and must be <= 2000 chars." });
   }

   try {
      const response = await axios.post(
         apiUrl,
         {
            model: "gpt-3.5-turbo",
            messages: [{ role: "user", content: userMessage }],
            max_tokens: 100,
         },
         {
            headers: {
               "Content-Type": "application/json",
               Authorization: `Bearer ${apiKey}`,
            },
         },
      );

      res.json(response.data);
   } catch (error) {
      console.error("OpenAI API error:", error.message);
      res.status(502).json({
         error: "Failed to get a response from the AI service.",
      });
   }
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log("Server listening on port", port));
