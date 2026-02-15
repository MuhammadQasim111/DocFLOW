"use client";

import React, { useState } from "react";
import {
    Plug,
    ExternalLink,
    CheckCircle2,
    XCircle,
    Settings2,
    Plus,
    Trash2,
    RefreshCw,
    Zap,
    ShieldCheck,
    Send,
    Loader2
} from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function IntegrationsPage() {
    const [isTesting, setIsTesting] = useState(false);
    const [integrations, setIntegrations] = useState([
        { id: "1", name: "Google Sheets", provider: "GOOGLE", status: "CONNECTED", lastSync: "10 mins ago", icon: "/icons/google-sheets.svg" },
        { id: "2", name: "Zapier", provider: "ZAPIER", status: "CONNECTED", lastSync: "2 hours ago", icon: "/icons/zapier.svg" },
        { id: "3", name: "Salesforce", provider: "SALESFORCE", status: "DISCONNECTED", lastSync: "Never", icon: "/icons/salesforce.svg" },
        { id: "4", name: "Make.com", provider: "MAKE", status: "ERROR", lastSync: "1 day ago", icon: "/icons/make.svg" },
    ]);

    const [webhooks, setWebhooks] = useState([
        { id: "w1", url: "https://api.acme.com/webhooks/docs", events: ["document.completed"], status: "Active" },
        { id: "w2", url: "https://hooks.zapier.com/12345/abc", events: ["document.failed", "document.completed"], status: "Active" },
    ]);

    const testWebhook = () => {
        setIsTesting(true);
        setTimeout(() => {
            setIsTesting(false);
            toast.success("Webhook Test Successful", {
                description: "Received 200 OK from endpoint."
            });
        }, 1500);
    };

    return (
        <div className="space-y-8 pb-20">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Integrations</h1>
                    <p className="text-slate-500">Connect DocFlow to your existing tools and automate data export.</p>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {integrations.map((app) => (
                    <Card key={app.id} className="border-slate-200 overflow-hidden group">
                        <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                                <div className="h-12 w-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center font-bold text-slate-400 group-hover:border-indigo-200 group-hover:bg-indigo-50 transition-colors">
                                    <Plug size={24} />
                                </div>
                                <Badge
                                    variant="outline"
                                    className={cn(
                                        "text-[10px] font-bold uppercase tracking-wider",
                                        app.status === 'CONNECTED' ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                                            app.status === 'ERROR' ? "bg-rose-50 text-rose-700 border-rose-200" : "bg-slate-50 text-slate-500 border-slate-200"
                                    )}
                                >
                                    {app.status}
                                </Badge>
                            </div>
                            <CardTitle className="text-lg mt-4">{app.name}</CardTitle>
                            <CardDescription className="text-xs">Last sync: {app.lastSync}</CardDescription>
                        </CardHeader>
                        <CardFooter className="pt-3 border-t bg-slate-50/50">
                            <Button variant="ghost" size="sm" className="w-full text-indigo-600 font-bold hover:bg-white">
                                <Settings2 className="mr-2 h-4 w-4" /> Configure
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>

            <div className="space-y-6 pt-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Zap className="h-5 w-5 text-indigo-600" />
                        <h2 className="text-xl font-bold text-slate-900">Webhooks Manager</h2>
                    </div>
                    <Button className="bg-indigo-600 hover:bg-indigo-700">
                        <Plus className="mr-2 h-4 w-4" /> Add Webhook
                    </Button>
                </div>

                <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
                    <Table>
                        <TableHeader className="bg-slate-50">
                            <TableRow>
                                <TableHead>Endpoint URL</TableHead>
                                <TableHead>Events</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {webhooks.map((w) => (
                                <TableRow key={w.id}>
                                    <TableCell className="font-mono text-xs text-slate-600">{w.url}</TableCell>
                                    <TableCell>
                                        <div className="flex gap-1">
                                            {w.events.map(ev => (
                                                <Badge key={ev} variant="secondary" className="text-[10px] bg-slate-100">{ev}</Badge>
                                            ))}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 font-medium">Active</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="sm" onClick={testWebhook} disabled={isTesting}>
                                                {isTesting ? (
                                                    <Loader2 className="h-4 w-4 animate-spin text-slate-400" />
                                                ) : (
                                                    <Send className="h-4 w-4 text-slate-500" />
                                                )}
                                                <span className="ml-2 hidden sm:inline">Test</span>
                                            </Button>
                                            <Button variant="ghost" size="sm" className="text-rose-600 hover:bg-rose-50">
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="p-6 bg-slate-900 text-white rounded-2xl relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-4">
                                <ShieldCheck className="text-indigo-400" />
                                <h4 className="font-bold">API Security</h4>
                            </div>
                            <p className="text-sm text-slate-400 leading-relaxed">
                                All webhook payloads are signed with a unique HMAC secret. You should verify this signature in your backend to ensure requests originate from DocFlow.
                            </p>
                            <div className="mt-6 flex items-center justify-between bg-slate-800 p-3 rounded-lg border border-slate-700">
                                <code className="text-xs text-indigo-300 font-mono">df_sec_882k...99x</code>
                                <Button variant="ghost" size="sm" className="text-white hover:bg-slate-700 h-8">
                                    Copy Secret
                                </Button>
                            </div>
                        </div>
                        <div className="absolute top-0 right-0 opacity-10 -mr-8 -mt-8">
                            <Plug size={180} />
                        </div>
                    </div>

                    <div className="p-6 bg-white border border-slate-200 rounded-2xl flex flex-col justify-center">
                        <h4 className="font-bold text-slate-900 mb-2">Developer Documentation</h4>
                        <p className="text-sm text-slate-500 mb-6">
                            Learn how to build custom integrations using our REST API. Access full schema definitions and sample code.
                        </p>
                        <Button variant="outline" className="w-full border-slate-200 hover:bg-slate-50">
                            <ExternalLink className="mr-2 h-4 w-4" /> Read API Docs
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
