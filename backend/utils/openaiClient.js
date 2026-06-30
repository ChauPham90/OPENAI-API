import axios from "axios";

const OPENAI_API_URL = "https://api.openai.com/v1/chat/completions";

const DEFAULT_OPTIONS = {
   model: "gpt-3.5-turbo",
   max_tokens: 100,
   temperature: 0.7,
   n: 1,
};

function getHeaders() {
   return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
   };
}

export async function chatCompletion(messages, options = {}) {
   const response = await axios.post(
      OPENAI_API_URL,
      {
         ...DEFAULT_OPTIONS,
         ...options,
         messages,
      },
      { headers: getHeaders() },
   );
   return response.data;
}
