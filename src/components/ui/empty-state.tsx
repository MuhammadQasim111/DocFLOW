"use client";

import React from "react";
import { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
    icon: LucideIcon;
    title: string;
    description: string;
    actionLabel?: string;
    onAction?: () => void;
    className?: string;
}

export function EmptyState({
    icon: Icon,
    title,
    description,
    actionLabel,
    onAction,
    className
}: EmptyStateProps) {
    return (
        <div className={cn(
            "flex flex-col items-center justify-center p-12 text-center bg-white border border-dashed rounded-2xl",
            className
        )}>
            <div className="h-16 w-16 rounded-full bg-slate-50 flex items-center justify-center mb-4 text-slate-400">
                <Icon size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-900">{title}</h3>
            <p className="text-slate-500 mt-2 max-w-sm mx-auto">
                {description}
            </p>
            {actionLabel && (
                <Button
                    onClick={onAction}
                    className="mt-6 bg-indigo-600 hover:bg-indigo-700 shadow-md"
                >
                    {actionLabel}
                </Button>
            )}
        </div>
    );
}
