import compression from "compression";
import cors from "cors";
import express from "express";
import dotenv from "dotenv/config";
import { chatCompletion } from "./utils/openaiClient.js";
import { asyncHandler, errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(compression());
app.use(cors());
app.use(express.json());

app.get(
   "/completion",
   asyncHandler(async (req, res) => {
      const messages = [
         { role: "system", content: "You are a helpful assistant." },
         { role: "user", content: "What is the capital of France?" },
         { role: "assistant", content: "The capital of France is Paris." },
      ];

      const data = await chatCompletion(messages);
      const completion = data.choices[0];
      console.log(completion);
      res.status(200).json({ response: completion });
   }),
);

app.post(
   "/completion",
   asyncHandler(async (req, res) => {
      const messages = [{ role: "user", content: "how are you?" }];
      const data = await chatCompletion(messages);
      res.send(data);
   }),
);

app.use(errorHandler);

const port = process.env.PORT;
app.listen(port, () => console.log("app listen to port", port));
