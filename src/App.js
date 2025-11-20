import { useEffect, useRef, useState } from "react";
import "./styles.css";

export default function App() {
  const textInput = "Start editing to see some magic happen!";
  const [text, setText] = useState(textInput);
  const directionRef = useRef({ speed: 1, endIndex: 0 });

  useEffect(() => {
    const intervalId = setInterval(() => {
      if (directionRef.current.endIndex == textInput.length) {
        directionRef.current.speed = -1;
      }
      if (directionRef.current.endIndex == 0) {
        directionRef.current.speed = 1;
      }
      directionRef.current.endIndex += directionRef.current.speed;
      setText(textInput.slice(0, directionRef.current.endIndex));
    }, 100);
    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return (
    <div className="App">
      <h1>Hello CodeSandbox</h1>
      <h2>{text}</h2>
    </div>
  );
}
