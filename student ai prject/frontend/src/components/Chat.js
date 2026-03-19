import React, { useState } from "react";
import API from "../api"; // make sure api.js exists

function Chat() {

          // store chat messages
          const [messages, setMessages] = useState([]);

          // store input
          const [input, setInput] = useState("");

          // loading state
          const [loading, setLoading] = useState(false);

          // send message function
          const sendMessage = async () => {

                    // prevent empty message
                    if (!input.trim()) {
                              alert("Please enter a question");
                              return;
                    }

                    // user message
                    const userMessage = {
                              sender: "user",
                              text: input
                    };

                    // add user message to chat
                    setMessages(prev => [...prev, userMessage]);

                    setLoading(true);

                    try {

                              // call backend API
                              const res = await API.post(`/chat?question=${input}`);

                              const aiMessage = {
                                        sender: "ai",
                                        text: res.data.response
                              };

                              // add AI response
                              setMessages(prev => [...prev, aiMessage]);

                    } catch (error) {

                              console.error("Error:", error);

                              const errorMessage = {
                                        sender: "ai",
                                        text: "Backend connection error. Please make sure backend is running."
                              };

                              setMessages(prev => [...prev, errorMessage]);

                    }

                    setInput("");
                    setLoading(false);

          };

          return (

                    <div style={{
                              background: "#020617",
                              padding: "20px",
                              borderRadius: "10px"
                    }}>

                              <h3>AI Student Counsellor</h3>

                              {/* Chat messages */}
                              <div style={{ minHeight: "200px" }}>

                                        {messages.map((msg, index) => (

                                                  <div key={index}
                                                            style={{
                                                                      background:
                                                                                msg.sender === "user"
                                                                                          ? "#38bdf8"
                                                                                          : "#1e293b",

                                                                      padding: "10px",
                                                                      margin: "10px",
                                                                      borderRadius: "8px"
                                                            }}
                                                  >

                                                            <b>{msg.sender === "user" ? "You" : "AI"}:</b>
                                                            <br />
                                                            {msg.text}

                                                  </div>

                                        ))}

                                        {loading && <p>AI is typing...</p>}

                              </div>

                              {/* Input box */}
                              <div style={{ display: "flex" }}>

                                        <input
                                                  type="text"
                                                  value={input}
                                                  onChange={(e) => setInput(e.target.value)}
                                                  placeholder="Ask about courses..."
                                                  style={{
                                                            flex: 1,
                                                            padding: "10px"
                                                  }}
                                        />

                                        <button
                                                  onClick={sendMessage}
                                                  style={{
                                                            padding: "10px",
                                                            marginLeft: "10px",
                                                            background: "#38bdf8",
                                                            border: "none",
                                                            color: "white"
                                                  }}
                                        >
                                                  Send
                                        </button>

                              </div>

                    </div>

          );

}

export default Chat;
