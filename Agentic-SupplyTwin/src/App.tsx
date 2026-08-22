/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AppProvider } from "./context/AppContext";
import { Toaster } from "sonner";
import LoginPage from "./components/LoginPage";
import IntroPage from "./components/IntroPage";
import DashboardContainer from "./components/DashboardContainer";

type Page = "login" | "intro" | "dashboard";

export default function App() {
  const [page, setPage] = useState<Page>("login");

  return (
    <AppProvider>
      <Toaster position="top-right" theme="dark" richColors />
      <div className="flex flex-col h-screen overflow-hidden bg-app-bg selection:bg-brand-blue/30 relative">
        {/* Background radial gradients for depth */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/4 w-[1000px] h-[600px] bg-brand-blue/15 rounded-full blur-[120px] -translate-y-1/2" />
          <div className="absolute bottom-0 right-1/4 w-[800px] h-[500px] bg-brand-purple/15 rounded-full blur-[120px] translate-y-1/2" />
        </div>

        {/* Ambient noise texture overlay */}
        <div
          className="fixed inset-0 opacity-[0.03] pointer-events-none z-[100]"
          style={{
            backgroundImage:
              'url("https://grainy-gradients.vercel.app/noise.svg")',
          }}
        />

        {/* Conditional Page Rendering with Transitions */}
        <AnimatePresence mode="wait">
          {page === "login" && (
            <motion.div
              key="login"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="relative z-10 w-full h-full"
            >
              <LoginPage onLogin={() => setPage("intro")} />
            </motion.div>
          )}

          {page === "intro" && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="relative z-10 w-full h-full"
            >
              <IntroPage onStart={() => setPage("dashboard")} />
            </motion.div>
          )}

          {page === "dashboard" && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative z-10 w-full h-full"
            >
              <DashboardContainer />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppProvider>
  );
}
