import React from "react";
import ReactDOM from "react-dom/client";
import { QueryProvider } from "@/providers";
import { Router } from "@/components";
import "@/styles/index.css";
import AuthProvider from "@/providers/auth-provider";

const rootElement = document.getElementById("root")!;

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <QueryProvider>
      <AuthProvider>
        <Router />
      </AuthProvider>
    </QueryProvider>
  </React.StrictMode>
);
