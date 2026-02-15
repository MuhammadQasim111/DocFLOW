"use client";

import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, X, File, AlertCircle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface FileUploadZoneProps {
    onFilesSelected: (files: File[]) => void;
    isUploading: boolean;
}

export function FileUploadZone({ onFilesSelected, isUploading }: FileUploadZoneProps) {
    const [files, setFiles] = useState<File[]>([]);
    const [rejectedFiles, setRejectedFiles] = useState<any[]>([]);

    const onDrop = useCallback((acceptedFiles: File[], fileRejections: any[]) => {
        if (acceptedFiles.length > 0) {
            setFiles(prev => [...prev, ...acceptedFiles]);
            onFilesSelected(acceptedFiles);
        }
        if (fileRejections.length > 0) {
            setRejectedFiles(fileRejections);
        }
    }, [onFilesSelected]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'application/pdf': ['.pdf'],
            'image/jpeg': ['.jpg', '.jpeg'],
            'image/png': ['.png']
        },
        maxSize: 10 * 1024 * 1024, // 10MB
        disabled: isUploading
    });

    const removeFile = (fileToRemove: File) => {
        setFiles(files.filter(f => f !== fileToRemove));
    };

    return (
        <div className="space-y-6">
            <div
                {...getRootProps()}
                className={cn(
                    "relative flex flex-col items-center justify-center border-2 border-dashed rounded-2xl p-12 transition-all cursor-pointer",
                    isDragActive ? "border-indigo-500 bg-indigo-50/50" : "border-slate-200 hover:border-slate-300 bg-white",
                    isUploading && "opacity-50 cursor-not-allowed"
                )}
            >
                <input {...getInputProps()} />
                <div className="h-16 w-16 rounded-full bg-indigo-50 flex items-center justify-center mb-4">
                    <Upload className={cn("h-8 w-8 text-indigo-600", isDragActive && "animate-bounce")} />
                </div>
                <div className="text-center">
                    <p className="text-lg font-semibold text-slate-900">
                        {isDragActive ? "Drop the files here" : "Click to upload or drag and drop"}
                    </p>
                    <p className="text-sm text-slate-500 mt-1">
                        Support PDF, JPEG, PNG (max. 10MB)
                    </p>
                </div>
            </div>

            {files.length > 0 && (
                <div className="space-y-3">
                    <h3 className="font-semibold text-slate-900">Files to process ({files.length})</h3>
                    <div className="grid gap-3">
                        {files.map((file, index) => (
                            <div
                                key={`${file.name}-${file.size}-${index}`}
                                className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl shadow-sm group"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 rounded-lg bg-slate-100 flex items-center justify-center">
                                        <File className="h-5 w-5 text-slate-500" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-slate-900">{file.name}</p>
                                        <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(1)} KB</p>
                                    </div>
                                </div>
                                {!isUploading && (
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8 text-slate-400 hover:text-rose-600"
                                        onClick={() => removeFile(file)}
                                    >
                                        <X size={16} />
                                    </Button>
                                )}
                                {isUploading && (
                                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {rejectedFiles.length > 0 && (
                <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-rose-500 mt-0.5 flex-shrink-0" />
                    <div>
                        <p className="text-sm font-semibold text-rose-800">Some files were rejected</p>
                        <ul className="text-xs text-rose-600 mt-1 list-disc list-inside">
                            {rejectedFiles.map(({ file, errors }) => (
                                <li key={file.name}>
                                    {file.name}: {errors.map((e: any) => e.message).join(", ")}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </div>
    );
}
