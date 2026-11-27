
// import { useEffect, useRef, useState } from "react";
// import {
//   MessageCircle,
//   X,
//   Send,
//   Bot,
//   User,
//   Mic,
//   Trash2,
//   Sparkles,
//   Minus
// } from "lucide-react";

// import "../App.css";

// const suggestions = [
//   "What products are available?",
//   "How can I register as a vendor?",
//   "How do I request a quotation?",
//   "How can I track my order?"
// ];

// function getMockResponse(question) {
//   const q = question.toLowerCase();

//   if (q.includes("product") || q.includes("material")) {
//     return "ConEco is a construction materials marketplace. You can explore available construction products and connect with vendors. Once our product knowledge base is connected, I can provide more specific product information.";
//   }

//   if (q.includes("vendor") || q.includes("register")) {
//     return "To become a vendor, visit the vendor registration section on ConEco and follow the registration process. Our chatbot will provide detailed instructions after connecting to the ConEco knowledge base.";
//   }

//   if (q.includes("quotation") || q.includes("rfq")) {
//     return "You can submit a Request for Quotation (RFQ) to request pricing from vendors. Visit the RFQ section and provide your product and quantity requirements.";
//   }

//   if (q.includes("order") || q.includes("delivery")) {
//     return "You can manage your orders through your ConEco account. Live order tracking will be available after we connect the chatbot to the authorized order APIs.";
//   }

//   if (q.includes("payment") || q.includes("bill")) {
//     return "For payment and billing information, please refer to the relevant section of the ConEco marketplace. I'll be able to answer specific policy questions after the RAG knowledge base is connected.";
//   }

//   return "Thanks for your question! I'm the ConEco AI Assistant. Currently, I'm running in frontend demo mode. Once the RAG backend is connected, I'll answer using ConEco's actual documents and information.";
// }

// function Chatbot() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [messages, setMessages] = useState([
//     {
//       id: 1,
//       sender: "bot",
//       text: "Hello! Welcome to ConEco. 👋 I'm your AI assistant. How can I help you today?",
//       time: new Date()
//     }
//   ]);

//   const [input, setInput] = useState("");
//   const [isTyping, setIsTyping] = useState(false);
//   const [listening, setListening] = useState(false);
//   const [voiceError, setVoiceError] = useState("");

//   const messagesEndRef = useRef(null);
//   const recognitionRef = useRef(null);

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages, isTyping]);

//   useEffect(() => {
//     return () => {
//       recognitionRef.current?.stop();
//     };
//   }, []);

//   function sendMessage(text = input) {
//     const messageText = text.trim();

//     if (!messageText || isTyping) return;

//     const userMessage = {
//       id: Date.now(),
//       sender: "user",
//       text: messageText,
//       time: new Date()
//     };

//     setMessages((previous) => [...previous, userMessage]);
//     setInput("");
//     setVoiceError("");
//     setIsTyping(true);

//     // Temporary mock response.
//     // Later, replace this with a FastAPI RAG API request.
//     setTimeout(() => {
//       const botMessage = {
//         id: Date.now() + 1,
//         sender: "bot",
//         text: getMockResponse(messageText),
//         time: new Date()
//       };

//       setMessages((previous) => [...previous, botMessage]);
//       setIsTyping(false);
//     }, 1000);
//   }

//   function startVoiceInput() {
//     const SpeechRecognition =
//       window.SpeechRecognition || window.webkitSpeechRecognition;

//     if (!SpeechRecognition) {
//       setVoiceError("Voice input is not supported in this browser. Try Chrome or Edge.");
//       return;
//     }

//     if (listening) {
//       recognitionRef.current?.stop();
//       setListening(false);
//       return;
//     }

//     const recognition = new SpeechRecognition();

//     recognition.lang = "en-IN";
//     recognition.interimResults = true;
//     recognition.continuous = false;

//     recognition.onstart = () => {
//       setListening(true);
//       setVoiceError("");
//     };

//     recognition.onresult = (event) => {
//       let transcript = "";

//       for (let i = event.resultIndex; i < event.results.length; i++) {
//         transcript += event.results[i][0].transcript;
//       }

//       setInput(transcript);
//     };

//     recognition.onerror = (event) => {
//       setVoiceError(
//         event.error === "not-allowed"
//           ? "Please allow microphone access in your browser."
//           : "Voice input could not be completed. Please try again."
//       );
//       setListening(false);
//     };

//     recognition.onend = () => {
//       setListening(false);
//     };

//     recognitionRef.current = recognition;
//     recognition.start();
//   }

//   function clearChat() {
//     recognitionRef.current?.stop();
//     setListening(false);
//     setVoiceError("");
//     setIsTyping(false);

//     setMessages([
//       {
//         id: Date.now(),
//         sender: "bot",
//         text: "Hello! Welcome to ConEco. 👋 How can I help you today?",
//         time: new Date()
//       }
//     ]);
//   }

//   function formatTime(time) {
//     return new Date(time).toLocaleTimeString([], {
//       hour: "2-digit",
//       minute: "2-digit"
//     });
//   }

//   return (
//     <>
//       {!isOpen && (
//         <button
//           className="chat-launcher"
//           onClick={() => setIsOpen(true)}
//           aria-label="Open ConEco chatbot"
//         >
//           <MessageCircle size={27} />
//           <span className="launcher-dot"></span>
//         </button>
//       )}

//       {isOpen && (
//         <section className="chat-window">
//           <header className="chat-header">
//             <div className="header-profile">
//               <div className="bot-avatar">
//                 <Bot size={23} />
//               </div>

//               <div>
//                 <h3>ConEco Assistant</h3>
//                 <span className="online-status">
//                   <span></span> Online · AI Support
//                 </span>
//               </div>
//             </div>

//             <div className="header-actions">
//               <button onClick={clearChat} title="Clear conversation">
//                 <Trash2 size={17} />
//               </button>

//               <button
//                 onClick={() => setIsOpen(false)}
//                 title="Minimize chat"
//               >
//                 <Minus size={19} />
//               </button>

//               <button
//                 onClick={() => setIsOpen(false)}
//                 title="Close chat"
//               >
//                 <X size={20} />
//               </button>
//             </div>
//           </header>

//           <div className="chat-welcome">
//             <Sparkles size={15} />
//             <span>AI-powered assistance for ConEco Marketplace</span>
//           </div>

//           <div className="messages-area">
//             {messages.map((message) => (
//               <div
//                 key={message.id}
//                 className={`message-row ${message.sender}`}
//               >
//                 {message.sender === "bot" && (
//                   <div className="message-avatar">
//                     <Bot size={17} />
//                   </div>
//                 )}

//                 <div className="message-content">
//                   <div className="message-bubble">
//                     {message.text}
//                   </div>
//                   <span className="message-time">
//                     {formatTime(message.time)}
//                   </span>
//                 </div>

//                 {message.sender === "user" && (
//                   <div className="message-avatar user-avatar">
//                     <User size={17} />
//                   </div>
//                 )}
//               </div>
//             ))}

//             {isTyping && (
//               <div className="message-row bot">
//                 <div className="message-avatar">
//                   <Bot size={17} />
//                 </div>

//                 <div className="typing-indicator">
//                   <span></span>
//                   <span></span>
//                   <span></span>
//                 </div>
//               </div>
//             )}

//             <div ref={messagesEndRef} />
//           </div>

//           {messages.length <= 1 && (
//             <div className="suggestion-area">
//               <p>Suggested questions</p>

//               {suggestions.map((suggestion) => (
//                 <button
//                   key={suggestion}
//                   onClick={() => sendMessage(suggestion)}
//                   disabled={isTyping}
//                 >
//                   {suggestion}
//                 </button>
//               ))}
//             </div>
//           )}

//           <div className="chat-footer">
//             {voiceError && (
//               <div className="voice-error">{voiceError}</div>
//             )}

//             <form
//               className="chat-input-area"
//               onSubmit={(event) => {
//                 event.preventDefault();
//                 sendMessage();
//               }}
//             >
//               <input
//                 type="text"
//                 placeholder="Ask anything about ConEco..."
//                 value={input}
//                 onChange={(event) => setInput(event.target.value)}
//                 disabled={isTyping}
//               />

//               <button
//                 type="button"
//                 className={`mic-button ${listening ? "listening" : ""}`}
//                 onClick={startVoiceInput}
//                 title="Voice input"
//                 aria-label="Voice input"
//               >
//                 <Mic size={19} />
//               </button>

//               <button
//                 type="submit"
//                 className="send-button"
//                 disabled={!input.trim() || isTyping}
//                 aria-label="Send message"
//               >
//                 <Send size={18} />
//               </button>
//             </form>

//             <p className="footer-note">
//               Powered by ConEco AI Assistant
//             </p>
//           </div>
//         </section>
//       )}
//     </>
//   );
// }

// export default Chatbot;


// async function sendMessage(text = input) {
//   const messageText = text.trim();

//   if (!messageText || isTyping) return;

//   const userMessage = {
//     id: Date.now(),
//     sender: "user",
//     text: messageText,
//     time: new Date()
//   };

//   setMessages((previous) => [...previous, userMessage]);
//   setInput("");
//   setVoiceError("");
//   setIsTyping(true);

//   try {
//     const response = await fetch("http://127.0.0.1:8000/chat", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         "Accept": "application/json"
//       },
//       body: JSON.stringify({
//         message: messageText
//       })
//     });

//     if (!response.ok) {
//       throw new Error(`Server error: ${response.status}`);
//     }

//     const data = await response.json();

//     const botMessage = {
//       id: Date.now() + 1,
//       sender: "bot",
//       text: data.answer || "Sorry, I couldn't generate an answer.",
//       time: new Date()
//     };

//     setMessages((previous) => [...previous, botMessage]);

//   } catch (error) {
//     console.error("Chatbot API Error:", error);

//     const errorMessage = {
//       id: Date.now() + 1,
//       sender: "bot",
//       text: "Sorry, I couldn't connect to the ConEco server. Please try again.",
//       time: new Date()
//     };

//     setMessages((previous) => [...previous, errorMessage]);

//   } finally {
//     setIsTyping(false);
//   }
// }


import { useEffect, useRef, useState } from "react";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  Mic,
  Trash2,
  Sparkles,
  Minus
} from "lucide-react";

import "../App.css";

const suggestions = [
  "What products are available?",
  "How can I register as a vendor?",
  "How do I request a quotation?",
  "How can I track my order?"
];

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Hello! Welcome to ConEco. 👋 I'm your AI assistant. How can I help you today?",
      time: new Date()
    }
  ]);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceError, setVoiceError] = useState("");

  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  // Send message to FastAPI backend
  async function sendMessage(text = input) {
    const messageText = text.trim();

    if (!messageText || isTyping) return;

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: messageText,
      time: new Date()
    };

    setMessages((previous) => [...previous, userMessage]);
    setInput("");
    setVoiceError("");
    setIsTyping(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            message: messageText
          })
        }
      );

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();

      console.log("Backend response:", data);

      const botMessage = {
        id: Date.now() + 1,
        sender: "bot",
        text: data.answer || "No answer received from backend.",
        time: new Date()
      };

      setMessages((previous) => [...previous, botMessage]);

    } catch (error) {
      console.error("Chatbot API Error:", error);

      const errorMessage = {
        id: Date.now() + 1,
        sender: "bot",
        text: "Unable to connect to ConEco server. Please check whether the backend is running.",
        time: new Date()
      };

      setMessages((previous) => [...previous, errorMessage]);

    } finally {
      setIsTyping(false);
    }
  }

  // Voice input
  function startVoiceInput() {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceError(
        "Voice input is not supported in this browser. Try Chrome or Edge."
      );
      return;
    }

    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.interimResults = true;
    recognition.continuous = false;

    recognition.onstart = () => {
      setListening(true);
      setVoiceError("");
    };

    recognition.onresult = (event) => {
      let transcript = "";

      for (
        let i = event.resultIndex;
        i < event.results.length;
        i++
      ) {
        transcript += event.results[i][0].transcript;
      }

      setInput(transcript);
    };

    recognition.onerror = (event) => {
      setVoiceError(
        event.error === "not-allowed"
          ? "Please allow microphone access in your browser."
          : "Voice input could not be completed. Please try again."
      );

      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  }

  // Clear conversation
  function clearChat() {
    recognitionRef.current?.stop();

    setListening(false);
    setVoiceError("");
    setIsTyping(false);

    setMessages([
      {
        id: Date.now(),
        sender: "bot",
        text: "Hello! Welcome to ConEco. 👋 How can I help you today?",
        time: new Date()
      }
    ]);
  }

  // Format message time
  function formatTime(time) {
    return new Date(time).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  return (
    <>
      {!isOpen && (
        <button
          className="chat-launcher"
          onClick={() => setIsOpen(true)}
          aria-label="Open ConEco chatbot"
        >
          <MessageCircle size={27} />
          <span className="launcher-dot"></span>
        </button>
      )}

      {isOpen && (
        <section className="chat-window">

          <header className="chat-header">
            <div className="header-profile">

              <div className="bot-avatar">
                <Bot size={23} />
              </div>

              <div>
                <h3>ConEco Assistant</h3>

                <span className="online-status">
                  <span></span> Online · AI Support
                </span>
              </div>

            </div>

            <div className="header-actions">

              <button
                onClick={clearChat}
                title="Clear conversation"
              >
                <Trash2 size={17} />
              </button>

              <button
                onClick={() => setIsOpen(false)}
                title="Minimize chat"
              >
                <Minus size={19} />
              </button>

              <button
                onClick={() => setIsOpen(false)}
                title="Close chat"
              >
                <X size={20} />
              </button>

            </div>
          </header>

          <div className="chat-welcome">
            <Sparkles size={15} />
            <span>
              AI-powered assistance for ConEco Marketplace
            </span>
          </div>

          <div className="messages-area">

            {messages.map((message) => (
              <div
                key={message.id}
                className={`message-row ${message.sender}`}
              >

                {message.sender === "bot" && (
                  <div className="message-avatar">
                    <Bot size={17} />
                  </div>
                )}

                <div className="message-content">

                  <div className="message-bubble">
                    {message.text}
                  </div>

                  <span className="message-time">
                    {formatTime(message.time)}
                  </span>

                </div>

                {message.sender === "user" && (
                  <div className="message-avatar user-avatar">
                    <User size={17} />
                  </div>
                )}

              </div>
            ))}

            {isTyping && (
              <div className="message-row bot">

                <div className="message-avatar">
                  <Bot size={17} />
                </div>

                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

              </div>
            )}

            <div ref={messagesEndRef} />

          </div>

          {messages.length <= 1 && (
            <div className="suggestion-area">

              <p>Suggested questions</p>

              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => sendMessage(suggestion)}
                  disabled={isTyping}
                >
                  {suggestion}
                </button>
              ))}

            </div>
          )}

          <div className="chat-footer">

            {voiceError && (
              <div className="voice-error">
                {voiceError}
              </div>
            )}

            <form
              className="chat-input-area"
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage();
              }}
            >

              <input
                type="text"
                placeholder="Ask anything about ConEco..."
                value={input}
                onChange={(event) => setInput(event.target.value)}
                disabled={isTyping}
              />

              <button
                type="button"
                className={`mic-button ${listening ? "listening" : ""}`}
                onClick={startVoiceInput}
                title="Voice input"
                aria-label="Voice input"
              >
                <Mic size={19} />
              </button>

              <button
                type="submit"
                className="send-button"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
              >
                <Send size={18} />
              </button>

            </form>

            <p className="footer-note">
              Powered by ConEco AI Assistant
            </p>

          </div>

        </section>
      )}
    </>
  );
}

export default Chatbot;
