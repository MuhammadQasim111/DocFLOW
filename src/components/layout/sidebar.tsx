"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NAVIGATION_ITEMS } from "@/lib/constants";
import { useAppStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, LogOut, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Sidebar() {
    const pathname = usePathname();
    const { isSidebarOpen, toggleSidebar, userRole } = useAppStore();

    return (
        <motion.aside
            initial={false}
            animate={{ width: isSidebarOpen ? 260 : 80 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={cn(
                "fixed left-0 top-0 z-40 h-screen border-r bg-white flex flex-col transition-all",
                !isSidebarOpen && "items-center"
            )}
        >
            <div className="flex h-16 items-center justify-between px-6 w-full">
                {isSidebarOpen && (
                    <Link href="/dashboard" className="flex items-center gap-2 font-bold text-xl text-indigo-600">
                        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                            D
                        </div>
                        <span>DocFlow</span>
                    </Link>
                )}
                {!isSidebarOpen && (
                    <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
                        D
                    </div>
                )}
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleSidebar}
                    className="hover:bg-slate-100"
                >
                    {isSidebarOpen ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}
                </Button>
            </div>

            <nav className="flex-1 space-y-1 px-3 mt-4">
                {NAVIGATION_ITEMS.map((item) => {
                    const isActive = pathname.startsWith(item.href);
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "group flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-indigo-50 text-indigo-700"
                                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                                !isSidebarOpen && "justify-center"
                            )}
                        >
                            <Icon
                                className={cn(
                                    "h-5 w-5 flex-shrink-0 transition-colors",
                                    isActive ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-500"
                                )}
                            />
                            <AnimatePresence>
                                {isSidebarOpen && (
                                    <motion.span
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -10 }}
                                        className="ml-3 truncate"
                                    >
                                        {item.name}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </Link>
                    );
                })}
            </nav>

            <div className="border-t p-4">
                <div className={cn("flex items-center gap-3", !isSidebarOpen && "justify-center")}>
                    <div className="h-9 w-9 rounded-full bg-slate-200" />
                    {isSidebarOpen && (
                        <div className="flex flex-col">
                            <span className="text-sm font-semibold text-slate-900">John Doe</span>
                            <span className="text-xs text-slate-500 uppercase">{userRole}</span>
                        </div>
                    )}
                </div>
                {isSidebarOpen && (
                    <Button
                        variant="ghost"
                        className="mt-4 w-full justify-start text-slate-600 hover:text-red-600 hover:bg-red-50"
                    >
                        <LogOut className="mr-2 h-4 w-4" />
                        Sign out
                    </Button>
                )}
            </div>
        </motion.aside>
    );
}
