import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import axios from "axios";

function App() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    axios
      .get("/api/apps")
      .then((response) => {
        setApps(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  });

  return (
    <>
      <h1>Connecting Frontend and Backend</h1>
      <div>Jokes : {apps.length}</div>
      {apps.map((app) => (
        <div key={app.id}>
          <h3>{app.title}</h3>
          <p>{app.content}</p>
        </div>
      ))}
    </>
  );
}

export default App;
