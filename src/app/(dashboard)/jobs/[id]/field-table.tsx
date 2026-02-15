"use client";

import React, { useState, useOptimistic, useTransition } from "react";
import { ExtractedField } from "@/types";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Check, AlertCircle, Sparkles } from "lucide-react";
import { updateFieldValueAction } from "@/actions/jobs";
import { toast } from "sonner";

interface FieldTableProps {
    jobId: string;
    initialFields: ExtractedField[];
}

export function FieldTable({ jobId, initialFields }: FieldTableProps) {
    const [fields, setFields] = useState(initialFields);
    const [isPending, startTransition] = useTransition();

    const handleUpdateField = async (id: string, value: any) => {
        // Local state update
        setFields(prev => prev.map(f => f.id === id ? { ...f, value } : f));

        // Server update
        startTransition(async () => {
            const result = await updateFieldValueAction(jobId, id, value);
            if (result.success) {
                setFields(prev => prev.map(f => f.id === id ? {
                    ...f,
                    confidence: result.confidence,
                    validationError: result.validationError
                } : f));
            }
        });
    };

    return (
        <div className="bg-white border-l h-full flex flex-col">
            <div className="p-4 border-b bg-slate-50 flex items-center justify-between">
                <h3 className="font-bold text-slate-900">Extracted Fields</h3>
                <Badge variant="outline" className="bg-white text-slate-500 font-medium">
                    {fields.length} Fields
                </Badge>
            </div>

            <div className="flex-1 overflow-auto">
                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-transparent">
                            <TableHead className="w-[180px]">Field Name</TableHead>
                            <TableHead>Value</TableHead>
                            <TableHead className="w-[100px] text-right">Conf.</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {fields.map((field) => (
                            <TableRow key={field.id} className="group transition-colors">
                                <TableCell className="font-medium text-slate-700">
                                    <div className="flex items-center gap-2">
                                        {field.name}
                                        {field.validationError && (
                                            <AlertCircle className="h-3 w-3 text-rose-500" />
                                        )}
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="relative">
                                        <Input
                                            value={field.value}
                                            onChange={(e) => handleUpdateField(field.id, e.target.value)}
                                            className={cn(
                                                "h-8 bg-transparent border-transparent hover:border-slate-200 focus:bg-white focus:border-indigo-300 transition-all",
                                                field.validationError ? "text-rose-600 focus:border-rose-300" : ""
                                            )}
                                        />
                                        {field.confidence > 0.9 && !field.validationError && (
                                            <Check className="absolute right-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-emerald-500" />
                                        )}
                                    </div>
                                </TableCell>
                                <TableCell className="text-right">
                                    <span
                                        className={cn(
                                            "text-xs font-bold px-1.5 py-0.5 rounded",
                                            field.confidence > 0.9 ? "bg-emerald-50 text-emerald-700" :
                                                field.confidence > 0.7 ? "bg-amber-50 text-amber-700" : "bg-rose-50 text-rose-700"
                                        )}
                                    >
                                        {(field.confidence * 100).toFixed(0)}%
                                    </span>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            <div className="p-4 border-t bg-slate-50/50">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Sparkles size={14} className="text-indigo-500" />
                    AI-driven extraction. Review highlighted fields.
                </div>
            </div>
        </div>
    );
}
