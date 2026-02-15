"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { FileUploadZone } from "./file-upload-zone";
import { ConfigurationPanel } from "./configuration-panel";
import { uploadDocumentAction, finalizeJobAction } from "@/actions/upload";
import { toast } from "sonner";
import { AppShell } from "@/components/layout/app-shell";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, CheckCircle2, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Step = 'UPLOAD' | 'CONFIGURE' | 'PROCESSING';

export default function UploadPage() {
    const router = useRouter();
    const [step, setStep] = useState<Step>('UPLOAD');
    const [files, setFiles] = useState<File[]>([]);
    const [extractedText, setExtractedText] = useState<string>("");
    const [isUploading, setIsUploading] = useState(false);
    const [jobId, setJobId] = useState<string | null>(null);

    const handleFilesSelected = async (selectedFiles: File[]) => {
        setFiles(selectedFiles);
        setIsUploading(true);

        const formData = new FormData();
        selectedFiles.forEach(f => formData.append('files', f));

        try {
            const result = await uploadDocumentAction(formData);
            if (result.success) {
                setJobId(result.jobId || "");
                setExtractedText(result.extractedText || "");
                setStep('CONFIGURE');
            } else {
                toast.error(result.error || "Processing failed");
            }
        } catch (error) {
            toast.error("An unexpected error occurred during processing");
        } finally {
            setIsUploading(false);
        }
    };

    const handleStartProcessing = async (config: any) => {
        if (!jobId) {
            toast.error("No active job found. Please re-upload.");
            setStep('UPLOAD');
            return;
        }

        setStep('PROCESSING');
        setIsUploading(true);

        try {
            // Real AI finalization happens here
            const result = await finalizeJobAction(jobId, config);

            if (result.success) {
                toast.success("Intelligence extraction complete!");
                router.push(`/jobs/${jobId}`);
            } else {
                toast.error(result.error || "Intelligence processing failed");
                setStep('CONFIGURE');
            }
        } catch (error) {
            toast.error("An unexpected error occurred during finalization");
            setStep('CONFIGURE');
        } finally {
            setIsUploading(false);
        }
    };

    const steps = [
        { id: 'UPLOAD', label: 'Upload Files' },
        { id: 'CONFIGURE', label: 'Configure Extraction' },
        { id: 'PROCESSING', label: 'Processing' },
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-20">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">Process Documents</h1>
                <p className="text-slate-500">Upload your documents for AI-powered data extraction.</p>
            </div>

            {/* Stepper */}
            <div className="flex items-center gap-4 py-4">
                {steps.map((s, i) => {
                    const isActive = step === s.id;
                    const isCompleted = steps.findIndex(x => x.id === step) > i;

                    return (
                        <React.Fragment key={s.id}>
                            <div className="flex items-center gap-2">
                                <div
                                    className={cn(
                                        "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all",
                                        isActive ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" :
                                            isCompleted ? "bg-emerald-500 text-white" : "bg-slate-200 text-slate-500"
                                    )}
                                >
                                    {isCompleted ? <CheckCircle2 size={16} /> : i + 1}
                                </div>
                                <span className={cn(
                                    "text-sm font-semibold",
                                    isActive ? "text-indigo-600" : isCompleted ? "text-emerald-600" : "text-slate-400"
                                )}>
                                    {s.label}
                                </span>
                            </div>
                            {i < steps.length - 1 && (
                                <div className="w-12 h-px bg-slate-200" />
                            )}
                        </React.Fragment>
                    );
                })}
            </div>

            <AnimatePresence mode="wait">
                {step === 'UPLOAD' && (
                    <motion.div
                        key="upload"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                    >
                        <FileUploadZone onFilesSelected={handleFilesSelected} isUploading={isUploading} />
                    </motion.div>
                )}

                {step === 'CONFIGURE' && (
                    <motion.div
                        key="config"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                    >
                        <ConfigurationPanel
                            files={files}
                            onConfigComplete={handleStartProcessing}
                            extractedText={extractedText}
                            jobId={jobId || ""}
                        />
                    </motion.div>
                )}

                {step === 'PROCESSING' && (
                    <motion.div
                        key="processing"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center py-20 bg-white border border-slate-200 rounded-2xl shadow-sm text-center"
                    >
                        <div className="relative mb-6">
                            <Loader2 className="h-16 w-16 text-indigo-600 animate-spin" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="h-8 w-8 rounded-full bg-indigo-50" />
                            </div>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900">Processing Documents...</h3>
                        <p className="text-slate-500 mt-2 max-w-xs mx-auto">
                            Our AI is analyzing your documents and extracting data. You'll be redirected shortly.
                        </p>
                        <div className="mt-8 w-full max-w-sm px-6">
                            <div className="flex justify-between text-xs font-semibold text-slate-500 mb-2">
                                <span>OCR Progress</span>
                                <span>85%</span>
                            </div>
                            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: "0%" }}
                                    animate={{ width: "85%" }}
                                    className="h-full bg-indigo-600 rounded-full"
                                />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
