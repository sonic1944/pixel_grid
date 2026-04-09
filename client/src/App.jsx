import React, { useEffect, useState } from "react";
import "./styles/App.css";
import PixelGrid from "./components/Pixelgrid";
import Toolbar from "./components/Toolbar";

const URL = import.meta.env.VITE_BACKEND_URL;
console.log(import.meta.env.VITE_BACKEND_URL);

const App = () => {
  const [selectedColor, setSelectedColor] = useState("black");
  const [grid, setGrid] = useState([]);

  useEffect(() => {
    fetch(`${URL}/grid`)
      .then((response) => response.json())
      .then((data) => setGrid(data.grid))
      .catch((error) => console.error("Error fetching grid data:", error));
  }, []);

  const updateColor = async (x, y) => {
  try {
    const response = await fetch(`${URL}/setGridColor`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ x, y, color: selectedColor }),
    });

    if (!response.ok) {
      throw new Error("Failed to update grid color");
    }

    const data = await response.json();
    setGrid(data.grid);
  } catch (error) {
    console.error("Error updating grid color:", error);
  }
};

  return (
    <div className="content-wrapper">
      <h1>Pixel Grid</h1>
      <PixelGrid grid={grid} updateColor={updateColor} />
      <Toolbar
        selectedColor={selectedColor}
        setSelectedColor={setSelectedColor}
      />
    </div>
  );
};

export default App;