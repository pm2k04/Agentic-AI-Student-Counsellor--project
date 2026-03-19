import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Chat from "./components/Chat";
import Courses from "./components/Courses";
import "./styles/main.css";

function App() {

  const [page, setPage] = useState("chat");

  return (

    <div className="app-layout">

      <Sidebar setPage={setPage} />

      <div className="main-content">

        {page === "chat" && <Chat />}

        {page === "courses" && <Courses />}

      </div>

    </div>

  );

}

export default App;


