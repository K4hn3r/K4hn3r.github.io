import { createRoot } from "react-dom/client";
import { Home } from "./Home";

const root = document.getElementById("root");

if (root && !root.hasChildNodes()) {
  createRoot(root).render(<Home pathname={window.location.pathname} />);
}
