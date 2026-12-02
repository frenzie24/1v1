import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import Connection from "./scripts/Connection";
import Canvas from "./scripts/Canvas";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const canvas = Canvas;
  const [cxn, setCxn] = useState(Connection)
  // override error  
  cxn.on("error", (err) => console.error("OH FUCK error:", err.type, err));
  
  return (
    <>
      <Canvas width={window.innerWidth} height={window.innerHeight} connection={cxn}/>
    </>
  );
}

export default App;
