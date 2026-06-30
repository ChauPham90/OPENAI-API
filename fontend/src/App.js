import React from "react";
import ChatLayout from "./components/ChatLayout";
import { sendMessage } from "./utils/api";

function App() {
   const getMessage = async () => {
      try {
         const data = await sendMessage("hello, how are you?");
         console.log(data);
      } catch (error) {
         console.error("Error:", error);
      }
   };

   return <ChatLayout onSubmit={getMessage} />;
}

export default App;
