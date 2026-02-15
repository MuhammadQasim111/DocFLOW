"use client";

import React from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function DocumentViewer({ documentName }: { documentName: string }) {
    // Mock bounding boxes based on document type
    const isVehicleReg = documentName.includes("Vehicle_Registration");

    const regions = isVehicleReg ? [
        { top: '35%', left: '16%', width: '38%', height: '8%', label: 'Owner Name' },
        { top: '55%', left: '16%', width: '22%', height: '4%', label: 'Chassis No' },
        { top: '70%', left: '16%', width: '15%', height: '4%', label: 'Engine No' },
        { top: '35%', left: '65%', width: '24%', height: '4%', label: 'CNIC' },
        { top: '30%', left: '44%', width: '11%', height: '54%', label: 'Reg No' }, // Vertical on left
    ] : [
        { top: '10%', left: '20%', width: '15%', height: '3%', label: 'Invoice No' },
        { top: '15%', left: '70%', width: '10%', height: '3%', label: 'Date' },
        { top: '25%', left: '15%', width: '30%', height: '5%', label: 'Vendor' },
        { top: '80%', left: '75%', width: '15%', height: '4%', label: 'Total' },
    ];

    return (
        <div className="relative w-full h-full bg-slate-100 rounded-tl-2xl overflow-hidden flex flex-col">
            <div className="absolute inset-0 p-8 flex items-center justify-center">
                {/* Placeholder for actual PDF/Image */}
                <div className="relative w-full max-w-2xl aspect-[1/1.4] bg-white shadow-2xl rounded border flex flex-col p-12">
                    {/* Mock Document Content */}
                    <div className="flex justify-between mb-20">
                        <div className="h-12 w-32 bg-slate-100 rounded" />
                        <div className="text-right space-y-2">
                            <div className="h-4 w-24 bg-slate-100 rounded ml-auto" />
                            <div className="h-4 w-32 bg-slate-100 rounded ml-auto" />
                        </div>
                    </div>
                    <div className="space-y-4 flex-1">
                        <div className="h-8 w-48 bg-slate-800 rounded opacity-5" />
                        <div className="h-4 w-full bg-slate-100 rounded" />
                        <div className="h-4 w-full bg-slate-100 rounded" />
                        <div className="h-4 w-3/4 bg-slate-100 rounded" />
                    </div>
                    <div className="h-24 w-full bg-slate-50 mt-20 border-t flex items-end justify-end p-4">
                        <div className="h-6 w-32 bg-slate-800 rounded opacity-10" />
                    </div>

                    {/* Extraction Regions Overlays */}
                    {regions.map((region, i) => (
                        <div
                            key={i}
                            className="absolute border-2 border-indigo-500/30 bg-indigo-500/10 rounded group cursor-help transition-all hover:bg-indigo-500/20 hover:border-indigo-500"
                            style={{
                                top: region.top,
                                left: region.left,
                                width: region.width,
                                height: region.height
                            }}
                        >
                            <div className="hidden group-hover:block absolute -top-6 left-0 whitespace-nowrap bg-indigo-600 text-white text-[10px] px-1.5 py-0.5 rounded font-bold shadow-lg">
                                {region.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-white/90 backdrop-blur-sm border shadow-xl rounded-full px-6 py-2">
                <span className="text-sm font-semibold text-slate-700">{documentName}</span>
                <div className="h-4 w-px bg-slate-200" />
                <div className="flex items-center gap-2">
                    <Badge variant="secondary">Page 1 / 1</Badge>
                    <div className="flex gap-1">
                        <button className="h-6 w-6 rounded hover:bg-slate-100 flex items-center justify-center font-bold">-</button>
                        <span className="text-xs font-medium px-2 py-0.5 bg-slate-50 rounded">100%</span>
                        <button className="h-6 w-6 rounded hover:bg-slate-100 flex items-center justify-center font-bold">+</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
