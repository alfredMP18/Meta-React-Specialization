import "./App.css";
import { useEffect, useState } from "react";

//HOC, MousePosition calculates x and y and returns de prop funtion
const MousePosition = ({ render }) => {
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const handleMousePositionChange = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMousePositionChange);

    return () => {
      window.removeEventListener("mousemove", handleMousePositionChange);
    };
  }, []);

  return render(mousePosition);
};

const PanelMouseLogger = () => {
  return (
    <MousePosition
      render={({ x, y }) => (
        <div className="BasicTracker">
          <p>Mouse position:</p>
          <div className="Row">
            <span>x: {x}</span>
            <span>y: {y}</span>
          </div>
        </div>
      )}
    />
  );
};

const PointMouseLogger = () => {
  return (
    <MousePosition
      render={({ x, y }) => (
        <p>
          ({x}, {y})
        </p>
      )}
    />
  );
};

function App() {
  return (
    <div className="App">
      <header className="Header">Little Lemon Restaurant 🍕</header>
      <PanelMouseLogger />
      <PointMouseLogger />
    </div>
  );
}

export default App;