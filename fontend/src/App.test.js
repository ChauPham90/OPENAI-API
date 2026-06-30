import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import axios from "axios";
import App from "./App";

jest.mock("axios");

describe("App component", () => {
   afterEach(() => {
      jest.restoreAllMocks();
   });

   it("renders the sidebar with New Chat button", () => {
      render(<App />);
      expect(screen.getByText("+ New Chat")).toBeInTheDocument();
   });

   it("renders the conversation history placeholder", () => {
      render(<App />);
      expect(screen.getByText("This is a conversation")).toBeInTheDocument();
   });

   it("renders the footer credit", () => {
      render(<App />);
      expect(screen.getByText("Make by Wookie")).toBeInTheDocument();
   });

   it("renders the main heading", () => {
      render(<App />);
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
         "Chau GPT",
      );
   });

   it("renders the input field", () => {
      render(<App />);
      expect(screen.getByRole("textbox")).toBeInTheDocument();
   });

   it("renders the submit button", () => {
      render(<App />);
      expect(screen.getByText("#")).toBeInTheDocument();
   });

   it("renders the info text", () => {
      render(<App />);
      expect(
         screen.getByText("random test about chat GPT"),
      ).toBeInTheDocument();
   });

   it("calls the backend API when submit is clicked", async () => {
      const fakeData = {
         choices: [{ message: { content: "I am good!" } }],
      };
      axios.post.mockResolvedValue({ data: fakeData });

      render(<App />);
      fireEvent.click(screen.getByText("#"));

      await waitFor(() => {
         expect(axios.post).toHaveBeenCalledTimes(1);
      });

      expect(axios.post).toHaveBeenCalledWith(
         "http://localhost:5000/completion",
         { messages: "hello, how are you?" },
         expect.objectContaining({
            headers: expect.objectContaining({
               "Content-Type": "application/json",
            }),
         }),
      );
   });

   it("handles API error gracefully when submit is clicked", async () => {
      const consoleSpy = jest
         .spyOn(console, "error")
         .mockImplementation(() => {});
      axios.post.mockRejectedValue(new Error("Network error"));

      render(<App />);
      fireEvent.click(screen.getByText("#"));

      await waitFor(() => {
         expect(consoleSpy).toHaveBeenCalledWith(
            "Error:",
            expect.any(Error),
         );
      });
   });
});
