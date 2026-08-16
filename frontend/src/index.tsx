import { createRoot } from "react-dom/client";
import "./index.css";
import {AppProviders} from "@/app/providers.tsx";

const rootElement = document.getElementById("root");

if (!rootElement) {
    throw new Error("Root element not found");
}

createRoot(rootElement).render(<AppProviders />);
