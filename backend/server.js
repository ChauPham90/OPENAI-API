import compression from "compression";
import cors from "cors";
import express from "express";
import axios from "axios";
import dotenv from "dotenv/config";

const app = express();

app.use(compression());
app.use(cors());
app.use(express.json());

const apiUrl = "https://api.openai.com/v1/chat/completions";
const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
   console.warn(
      "WARNING: OPENAI_API_KEY is not set. API requests will fail.",
   );
}

function formatAxiosError(error) {
   if (error.response) {
      return {
         status: error.response.status,
         message: error.response.data?.error?.message || error.response.statusText,
         type: "api_error",
      };
   }
   if (error.request) {
      return {
         status: 502,
         message: "No response received from OpenAI API",
         type: "network_error",
      };
   }
   return {
      status: 500,
      message: error.message || "An unexpected error occurred",
      type: "internal_error",
   };
}

app.get("/completion", async (req, res) => {
   const messages = [
      { role: "system", content: "You are a helpful assistant." },
      { role: "user", content: "What is the capital of France?" },
      { role: "assistant", content: "The capital of France is Paris." },
   ];

   try {
      const response = await axios.post(
         apiUrl,
         {
            model: "gpt-3.5-turbo",
            messages: messages,
            max_tokens: 100,
            temperature: 0.7,
            n: 1,
         },
         {
            headers: {
               "Content-Type": "application/json",
               Authorization: `Bearer ${apiKey}`,
            },
         },
      );

      const completion = response.data.choices[0];
      console.log(completion);
      res.status(200).json({ response: completion });
   } catch (error) {
      const { status, message, type } = formatAxiosError(error);
      console.error("GET /completion error:", { type, status, message });
      res.status(status).json({ error: message, type });
   }
});

app.post("/completion", async (req, res) => {
   try {
      const response = await axios.post(
         apiUrl,
         {
            model: "gpt-3.5-turbo",
            messages: [{ role: "user", content: "how are you?" }],
            max_tokens: 100,
         },
         {
            headers: {
               "Content-Type": "application/json",
               Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
            },
         },
      );

      res.send(response.data);
   } catch (error) {
      const { status, message, type } = formatAxiosError(error);
      console.error("POST /completion error:", { type, status, message });
      res.status(status).json({ error: message, type });
   }
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log("app listen to port", port));
