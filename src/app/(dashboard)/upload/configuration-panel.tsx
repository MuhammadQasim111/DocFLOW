"use client";

import React, { useState, useEffect } from "react";
import {
    Plus,
    Sparkles,
    Type,
    Hash,
    Calendar,
    Mail,
    DollarSign,
    ChevronDown,
    Info,
    X
} from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { analyzeDocumentAction, getTemplatesAction } from "@/actions/upload";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface ConfigPanelProps {
    files: File[];
    onConfigComplete: (config: any) => void;
    extractedText: string;
    jobId: string;
}

export function ConfigurationPanel({ files, onConfigComplete, extractedText, jobId }: ConfigPanelProps) {
    const [templates, setTemplates] = useState<any[]>([]);
    const [selectedTemplate, setSelectedTemplate] = useState<string>("");
    const [format, setFormat] = useState<string>("JSON");
    const [suggestedFields, setSuggestedFields] = useState<any[]>([]);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    useEffect(() => {
        async function init() {
            const t = await getTemplatesAction();
            setTemplates(t);
        }
        init();
    }, []);

    const handleAIAnalyze = async () => {
        setIsAnalyzing(true);
        try {
            const result = await analyzeDocumentAction(jobId, extractedText);
            if (result.success && result.data) {
                setSuggestedFields(result.data.fields);
                toast.success("AI Analysis Complete", {
                    description: `Successfully identified ${result.data.fields.length} potential fields.`
                });
            } else {
                toast.error(result.error || "Analysis failed");
            }
        } catch (error) {
            toast.error("AI Analysis failed due to an unexpected error.");
        } finally {
            setIsAnalyzing(false);
        }
    };

    const getIconForType = (type: string) => {
        switch (type) {
            case 'TEXT': return Type;
            case 'NUMBER': return Hash;
            case 'DATE': return Calendar;
            case 'EMAIL': return Mail;
            case 'CURRENCY': return DollarSign;
            default: return Type;
        }
    };

    return (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                <h3 className="text-xl font-bold text-slate-900">Configure Extraction</h3>
                <p className="text-sm text-slate-500">Match your documents to a template or use AI to discover fields.</p>
            </div>

            <div className="p-6 space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <Label className="text-base font-semibold">Base Template</Label>
                        <Select onValueChange={setSelectedTemplate} value={selectedTemplate}>
                            <SelectTrigger className="w-full bg-white border-slate-200 h-11">
                                <SelectValue placeholder="Select a template..." />
                            </SelectTrigger>
                            <SelectContent>
                                {templates.map(t => (
                                    <SelectItem key={t.id} value={t.id}>{t.name} ({t.category})</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                            <Info size={12} /> Templates define known field positions for higher accuracy.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <Label className="text-base font-semibold">Export Format</Label>
                        <RadioGroup defaultValue="JSON" className="flex gap-4" onValueChange={setFormat}>
                            {['JSON', 'CSV', 'Excel'].map((f) => (
                                <div key={f} className="flex items-center space-x-2 bg-slate-50 px-4 py-2.5 rounded-lg border border-slate-200 hover:border-indigo-300 transition-colors cursor-pointer">
                                    <RadioGroupItem value={f} id={`format-${f}`} className="text-indigo-600" />
                                    <Label htmlFor={`format-${f}`} className="font-medium cursor-pointer">{f}</Label>
                                </div>
                            ))}
                        </RadioGroup>
                    </div>
                </div>

                <div className="space-y-4 pt-4 border-t">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Label className="text-base font-semibold">Field Mapping</Label>
                            <Badge variant="outline" className="bg-indigo-50 text-indigo-700 border-indigo-100 font-medium">
                                AI Powered
                            </Badge>
                        </div>
                        {suggestedFields.length === 0 && (
                            <Button
                                variant="outline"
                                size="sm"
                                className="text-indigo-600 border-indigo-200 hover:bg-indigo-50"
                                onClick={handleAIAnalyze}
                                disabled={isAnalyzing}
                            >
                                {isAnalyzing ? (
                                    <Sparkles className="mr-2 h-4 w-4 animate-pulse" />
                                ) : (
                                    <Sparkles className="mr-2 h-4 w-4" />
                                )}
                                {isAnalyzing ? "Analyzing..." : "Suggest Fields"}
                            </Button>
                        )}
                    </div>

                    <div className="grid gap-3">
                        {isAnalyzing ? (
                            [...Array(3)].map((_, i) => <Skeleton key={i} className="h-14 w-full rounded-xl" />)
                        ) : suggestedFields.length > 0 ? (
                            suggestedFields.map((field, i) => {
                                const Icon = getIconForType(field.type);
                                return (
                                    <div key={i} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-xl group transition-all hover:border-indigo-200 hover:bg-white shadow-sm hover:shadow">
                                        <div className="flex items-center gap-3">
                                            <div className="h-8 w-8 rounded bg-white border border-slate-100 flex items-center justify-center text-slate-500">
                                                <Icon size={16} />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-semibold text-slate-900">{field.name}</span>
                                                <span className="text-xs text-slate-500">{field.type}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center gap-1.5 shrink-0">
                                                <span className="text-xs font-medium text-slate-500">Confidence:</span>
                                                <div className="w-12 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                                                    <div
                                                        className={cn(
                                                            "h-full rounded-full transition-all duration-1000",
                                                            field.confidence > 0.9 ? "bg-emerald-500" : field.confidence > 0.7 ? "bg-amber-500" : "bg-rose-500"
                                                        )}
                                                        style={{ width: `${field.confidence * 100}%` }}
                                                    />
                                                </div>
                                                <span className={cn(
                                                    "text-xs font-bold",
                                                    field.confidence > 0.9 ? "text-emerald-600" : field.confidence > 0.7 ? "text-amber-600" : "text-rose-600"
                                                )}>
                                                    {(field.confidence * 100).toFixed(0)}%
                                                </span>
                                            </div>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <X size={14} className="text-slate-400 hover:text-rose-600" />
                                            </Button>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <div className="flex flex-col items-center justify-center p-12 border border-dashed rounded-xl bg-slate-50/50 text-center">
                                <Sparkles className="h-10 w-10 text-slate-300 mb-3" />
                                <p className="text-sm font-medium text-slate-600">No fields mapped yet.</p>
                                <p className="text-xs text-slate-400 max-w-[200px] mt-1">Use AI suggestions or manually add fields to extract.</p>
                                <Button variant="ghost" size="sm" className="mt-4 border border-slate-200 hover:bg-white">
                                    <Plus className="mr-2 h-4 w-4" /> Add Field
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="p-6 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-3">
                <Button variant="ghost">Cancel</Button>
                <Button
                    className="bg-indigo-600 hover:bg-indigo-700 shadow-md"
                    onClick={() => onConfigComplete({ template: selectedTemplate, format })}
                    disabled={files.length === 0}
                >
                    Begin Job Processing
                </Button>
            </div>
        </div>
    );
}
