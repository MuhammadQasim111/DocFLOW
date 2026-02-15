"use client";

import React, { useEffect } from "react";
import { Sidebar } from "./sidebar";
import { TopNav } from "./top-nav";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";
import { motion, AnimatePresence } from "framer-motion";

export function AppShell({ children }: { children: React.ReactNode }) {
    const { isSidebarOpen } = useAppStore();

    return (
        <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">
            <Sidebar />

            <main
                className={cn(
                    "flex flex-1 flex-col transition-all duration-200 ease-out",
                    isSidebarOpen ? "pl-[260px]" : "pl-[80px]"
                )}
            >
                <TopNav />
                <div className="flex-1 p-8">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {children}
                    </motion.div>
                </div>
            </main>
            <Toaster position="top-right" richColors />
        </div>
    );
}
