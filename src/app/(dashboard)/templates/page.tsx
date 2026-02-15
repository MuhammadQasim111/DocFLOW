"use client";

import React, { useState } from "react";
import {
    Plus,
    Search,
    FileText,
    MoreVertical,
    Tags,
    Clock,
    Copy,
    Trash2,
    ExternalLink,
    Filter
} from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";

export default function TemplatesPage() {
    const [templates, setTemplates] = useState([
        { id: "1", name: "Standard Invoice", description: "Best for service-based invoices with clear line items.", category: "Finance", fields: 12, lastUsed: "2 hours ago" },
        { id: "2", name: "US W9 Form", description: "IRS Request for Taxpayer Identification Number and Certification.", category: "Compliance", fields: 8, lastUsed: "Yesterday" },
        { id: "3", name: "Simple Receipt", description: "Optimized for small slips and thermal paper receipts.", category: "Expenses", fields: 5, lastUsed: "3 days ago" },
        { id: "4", name: "Medical Record", description: "Extract patient info and diagnosis from standard medical forms.", category: "Healthcare", fields: 24, lastUsed: "Never" },
        { id: "5", name: "Purchase Order", description: "Match PO numbers to line items and internal codes.", category: "Supply Chain", fields: 15, lastUsed: "1 week ago" },
        { id: "6", name: "Shipping Label", description: "Extract tracking numbers and destination addresses.", category: "Logistics", fields: 6, lastUsed: "2 weeks ago" },
    ]);

    const handleDelete = (id: string, name: string) => {
        setTemplates(prev => prev.filter(t => t.id !== id));
        toast.success(`Template "${name}" deleted`);
    };

    return (
        <div className="space-y-8 pb-20">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Template Library</h1>
                    <p className="text-slate-500">Create and manage document extraction schemas.</p>
                </div>
                <Button className="bg-indigo-600 hover:bg-indigo-700 shadow-md">
                    <Plus className="mr-2 h-4 w-4" /> Create Template
                </Button>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                        placeholder="Search templates by name or category..."
                        className="pl-10 bg-white border-slate-200"
                    />
                </div>
                <Button variant="outline" className="border-slate-200">
                    <Filter className="mr-2 h-4 w-4" /> Filter
                </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {templates.map((template) => (
                    <Card key={template.id} className="group border-slate-200 shadow-sm transition-all hover:shadow-md hover:border-indigo-200">
                        <CardHeader className="pb-3">
                            <div className="flex items-start justify-between">
                                <div className="h-10 w-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                                    <FileText size={20} />
                                </div>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-slate-900">
                                            <MoreVertical size={16} />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem className="cursor-pointer">
                                            <ExternalLink className="mr-2 h-4 w-4" /> Edit Schema
                                        </DropdownMenuItem>
                                        <DropdownMenuItem className="cursor-pointer">
                                            <Copy className="mr-2 h-4 w-4" /> Duplicate
                                        </DropdownMenuItem>
                                        <DropdownMenuItem
                                            className="cursor-pointer text-rose-600 focus:text-rose-600 focus:bg-rose-50"
                                            onClick={() => handleDelete(template.id, template.name)}
                                        >
                                            <Trash2 className="mr-2 h-4 w-4" /> Delete
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                            <div className="mt-4">
                                <CardTitle className="text-lg font-bold text-slate-900">{template.name}</CardTitle>
                                <CardDescription className="line-clamp-2 mt-1">{template.description}</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent className="pb-3">
                            <div className="flex items-center gap-4 text-xs text-slate-500">
                                <div className="flex items-center gap-1.5">
                                    <Tags size={14} className="text-slate-400" />
                                    <span className="font-semibold text-slate-700">{template.category}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <FileText size={14} className="text-slate-400" />
                                    <span className="font-semibold text-slate-700">{template.fields} Fields</span>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="pt-3 border-t bg-slate-50/50 rounded-b-xl flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                                <Clock size={12} />
                                Used {template.lastUsed}
                            </div>
                            <Button variant="ghost" size="sm" className="h-8 text-indigo-600 font-bold hover:bg-white hover:text-indigo-700">
                                Use Template
                            </Button>
                        </CardFooter>
                    </Card>
                ))}

                <button className="flex flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed border-slate-200 p-8 transition-all hover:bg-slate-50 hover:border-indigo-300 group">
                    <div className="h-12 w-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                        <Plus size={24} />
                    </div>
                    <div className="text-center">
                        <p className="font-bold text-slate-900">Create New Template</p>
                        <p className="text-xs text-slate-500 mt-1">Define custom fields and extraction rules.</p>
                    </div>
                </button>
            </div>
        </div>
    );
}
