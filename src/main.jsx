import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Concepts from "./Concepts.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Concepts />
  </StrictMode>
);
