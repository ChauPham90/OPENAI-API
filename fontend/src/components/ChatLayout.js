import React from "react";

function Sidebar() {
   return (
      <section className="side-bar">
         <button> + New Chat</button>
         <ul className="history">
            <li>This is a conversation</li>
         </ul>
         <nav>
            <p>Make by Wookie</p>
         </nav>
      </section>
   );
}

function ChatLayout({ children, onSubmit }) {
   return (
      <div className="app">
         <Sidebar />
         <section className="main">
            <h1>Chau GPT</h1>
            <ul className="feed">{children}</ul>
            <div className="bottom-section">
               <div className="input-container">
                  <input />
                  <div id="submit" onClick={onSubmit}>
                     #
                  </div>
               </div>
               <p className="infor">random test about chat GPT</p>
            </div>
         </section>
      </div>
   );
}

export default ChatLayout;
