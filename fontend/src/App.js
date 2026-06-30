import React, { useState } from "react";
import axios from "axios";

const API_BASE_URL =
   process.env.REACT_APP_API_URL || "http://localhost:5000";

function App() {
   const [input, setInput] = useState("");
   const [messages, setMessages] = useState([]);

   const getMessage = async () => {
      if (!input.trim()) return;

      try {
         const response = await axios.post(
            `${API_BASE_URL}/completion`,
            { message: input.trim() },
            {
               headers: { "Content-Type": "application/json" },
            },
         );
         setMessages((prev) => [
            ...prev,
            { role: "user", content: input },
            {
               role: "assistant",
               content: response.data.choices?.[0]?.message?.content ?? "",
            },
         ]);
         setInput("");
      } catch (error) {
         console.error("Request failed:", error.message);
      }
   };

   return (
      <div className="app">
         <section className="side-bar">
            <button> + New Chat</button>
            <ul className="history">
               <li>This is a conversation</li>
            </ul>
            <nav>
               <p>Make by Wookie</p>
            </nav>
         </section>
         <section className="main">
            <h1>Chau GPT</h1>
            <ul className="feed">
               {messages.map((msg, i) => (
                  <li key={i}>
                     <strong>{msg.role}:</strong> {msg.content}
                  </li>
               ))}
            </ul>
            <div className="bottom-section">
               <div className="input-container">
                  <input
                     value={input}
                     onChange={(e) => setInput(e.target.value)}
                     onKeyDown={(e) => e.key === "Enter" && getMessage()}
                  />
                  <div id="submit" onClick={getMessage}>
                     #
                  </div>
               </div>
               <p className="infor">random test about chat GPT</p>
            </div>
         </section>
      </div>
   );
}

export default App;
