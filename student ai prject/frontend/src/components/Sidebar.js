import React from "react";

function Sidebar({ setPage }) {

          return (

                    <div className="sidebar">

                              <h2>AI Counsellor</h2>

                              <button onClick={() => setPage("chat")}>
                                        Chat
                              </button>

                              <button onClick={() => setPage("courses")}>
                                        Courses
                              </button>

                    </div>

          );

}

export default Sidebar;
