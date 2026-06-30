import { jest } from "@jest/globals";

// Mock axios before importing app
const mockPost = jest.fn();
jest.unstable_mockModule("axios", () => ({
   default: { post: mockPost },
}));

const { default: request } = await import("supertest");
const { default: app } = await import("../app.js");

describe("GET /completion", () => {
   afterEach(() => {
      jest.restoreAllMocks();
      mockPost.mockReset();
   });

   it("returns completion from OpenAI on success", async () => {
      const fakeChoice = {
         message: { role: "assistant", content: "Paris is the capital." },
         index: 0,
         finish_reason: "stop",
      };
      mockPost.mockResolvedValue({
         data: { choices: [fakeChoice] },
      });

      const res = await request(app).get("/completion");

      expect(res.status).toBe(200);
      expect(res.body).toEqual({ response: fakeChoice });
      expect(mockPost).toHaveBeenCalledTimes(1);
      expect(mockPost).toHaveBeenCalledWith(
         "https://api.openai.com/v1/chat/completions",
         expect.objectContaining({
            model: "gpt-3.5-turbo",
            messages: expect.arrayContaining([
               expect.objectContaining({ role: "user", content: "What is the capital of France?" }),
            ]),
            max_tokens: 100,
            temperature: 0.7,
            n: 1,
         }),
         expect.objectContaining({
            headers: expect.objectContaining({
               "Content-Type": "application/json",
            }),
         }),
      );
   });

   it("returns 500 when OpenAI API call fails", async () => {
      mockPost.mockRejectedValue({
         response: { data: { error: "API key invalid" } },
      });

      const res = await request(app).get("/completion");

      expect(res.status).toBe(500);
      expect(res.body).toEqual({
         error: "An error occurred while processing the request.",
      });
   });
});

describe("POST /completion", () => {
   afterEach(() => {
      jest.restoreAllMocks();
      mockPost.mockReset();
   });

   it("returns data from OpenAI on success", async () => {
      const fakeData = {
         id: "chatcmpl-123",
         choices: [
            { message: { role: "assistant", content: "I am fine!" } },
         ],
      };
      mockPost.mockResolvedValue({ data: fakeData });

      const res = await request(app)
         .post("/completion")
         .send({ messages: "hello" });

      expect(res.status).toBe(200);
      expect(res.body).toEqual(fakeData);
      expect(mockPost).toHaveBeenCalledTimes(1);
      expect(mockPost).toHaveBeenCalledWith(
         "https://api.openai.com/v1/chat/completions",
         expect.objectContaining({
            model: "gpt-3.5-turbo",
            messages: [{ role: "user", content: "how are you?" }],
            max_tokens: 100,
         }),
         expect.objectContaining({
            headers: expect.objectContaining({
               "Content-Type": "application/json",
            }),
         }),
      );
   });

   it("returns 500 when OpenAI API call fails", async () => {
      mockPost.mockRejectedValue(new Error("Network error"));

      const res = await request(app)
         .post("/completion")
         .send({ messages: "hello" });

      expect(res.status).toBe(500);
      expect(res.body).toEqual({
         error: "An error occurred while processing the request.",
      });
   });
});
