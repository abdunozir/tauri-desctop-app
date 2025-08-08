import { useState } from "react";
import reactLogo from "./assets/react.svg";
import { invoke } from "@tauri-apps/api/tauri";
import "./App.css";
import React, { useEffect } from "react";
import { createLokiDB } from "./LokiDB/useLokiDB";

function App() {
  const [greetMsg, setGreetMsg] = useState("");
  const [name, setName] = useState("");

  async function greet() {
    // Learn more about Tauri commands at https://v1.tauri.app/v1/guides/features/command
    setGreetMsg(await invoke("greet", { name }));
  }

  const [db, setDb] = useState(null);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    (async () => {
      const loki = await createLokiDB();
      setDb(loki);
      const usersCol =
        loki.getCollection("users") || loki.addCollection("users");
      setUsers(usersCol.find());
    })();
  }, []);

  const addUser = () => {
    const usersCol = db.getCollection("users");
    usersCol.insert({ name: "User " + Date.now(), created: new Date() });
    setUsers(usersCol.find());
  };
  return (
    <main className="container">
      <iframe
        src="https://ombor.ochmasiz.uz"
        style={{
          width: "100%",
          height: "100vh",
          border: "none",
        }}
        title="Ombor Web App"
        sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </main>
  );
}

export default App;
