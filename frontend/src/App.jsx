// ejemplo en App.jsx
import { useEffect, useState } from "react";

function App() {
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/")
      .then(res => res.text())
      .then(data => setMensaje(data));
  }, []);

  return <div>{mensaje}</div>;
}

export default App;
