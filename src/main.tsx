import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/anybody/wdth.css";
import "@fontsource-variable/instrument-sans/index.css";
import "@fontsource/instrument-serif/400-italic.css";
import App from "./App";
import "./creative.css";

const root = document.getElementById("root")!;
const app = <StrictMode><App /></StrictMode>;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
