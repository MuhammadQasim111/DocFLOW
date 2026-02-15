"use client";

import React from "react";
import {
    CreditCard,
    ArrowUpRight,
    Download,
    Check,
    Zap,
    AlertTriangle,
    History,
    TrendingUp
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { RoleGuard } from "@/components/layout/role-guard";
import { motion } from "framer-motion";

export default function BillingPage() {
    const creditsUsed = 850;
    const totalCredits = 5000;
    const percentage = (creditsUsed / totalCredits) * 100;

    const invoices = [
        { id: "INV-8821", date: "Feb 01, 2024", amount: "$49.00", status: "Paid" },
        { id: "INV-7712", date: "Jan 01, 2024", amount: "$49.00", status: "Paid" },
        { id: "INV-6605", date: "Dec 01, 2023", amount: "$49.00", status: "Paid" },
    ];

    return (
        <RoleGuard allowedRoles={['ADMIN']}>
            <div className="space-y-8 pb-20">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Billing & Credits</h1>
                        <p className="text-slate-500">Manage your subscription and track credit usage.</p>
                    </div>
                    <Button className="bg-indigo-600 hover:bg-indigo-700">
                        <Zap className="mr-2 h-4 w-4 fill-white" /> Upgrade Plan
                    </Button>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    <Card className="md:col-span-2 border-slate-200">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <CreditCard className="h-5 w-5 text-indigo-600" />
                                Current Balance
                            </CardTitle>
                            <CardDescription>Your credits reset on March 1st, 2024.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-end justify-between">
                                <div>
                                    <div className="text-4xl font-extrabold text-slate-900">4,150</div>
                                    <div className="text-sm font-medium text-slate-500 mt-1">Credits Remaining</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-sm font-bold text-emerald-600 flex items-center gap-1 justify-end">
                                        <TrendingUp size={14} /> Low usage this month
                                    </div>
                                    <div className="text-xs text-slate-400 mt-1">Average 25 credits / day</div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs font-bold text-slate-700">
                                    <span>Usage (850 / 5,000)</span>
                                    <span>17% used</span>
                                </div>
                                <Progress value={percentage} className="h-3 bg-slate-100" />
                            </div>
                            {percentage > 80 && (
                                <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
                                    <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5" />
                                    <div>
                                        <p className="text-sm font-bold text-amber-900">Low Credit Balance</p>
                                        <p className="text-xs text-amber-700">You have used more than 80% of your credits. Consider upgrading to avoid service interruption.</p>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card className="bg-indigo-600 text-white border-none shadow-xl shadow-indigo-200 overflow-hidden relative">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <Zap size={120} />
                        </div>
                        <CardHeader>
                            <CardTitle>Professional Plan</CardTitle>
                            <CardDescription className="text-indigo-100">$49/month • Active</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4 relative z-10">
                            <ul className="space-y-2">
                                {['5,000 Credits/mo', 'Priority Support', 'Custom Templates', 'Webhook Exports'].map(f => (
                                    <li key={f} className="flex items-center gap-2 text-sm font-medium">
                                        <Check size={16} className="text-indigo-300" /> {f}
                                    </li>
                                ))}
                            </ul>
                            <Button className="w-full bg-white text-indigo-600 hover:bg-slate-50 font-bold mt-4 shadow-lg shadow-indigo-900/20">
                                Manage Plan
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <History className="h-5 w-5 text-slate-400" />
                        <h2 className="text-xl font-bold text-slate-900">Billing History</h2>
                    </div>
                    <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
                        <Table>
                            <TableHeader className="bg-slate-50">
                                <TableRow>
                                    <TableHead>Invoice ID</TableHead>
                                    <TableHead>Billing Date</TableHead>
                                    <TableHead>Amount</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {invoices.map((inv) => (
                                    <TableRow key={inv.id}>
                                        <TableCell className="font-semibold text-slate-900">{inv.id}</TableCell>
                                        <TableCell className="text-sm text-slate-500">{inv.date}</TableCell>
                                        <TableCell className="text-sm font-medium text-slate-900">{inv.amount}</TableCell>
                                        <TableCell>
                                            <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                                                {inv.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="sm" className="text-indigo-600">
                                                <Download className="h-4 w-4 mr-2" /> PDF
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </div>
            </div>
        </RoleGuard>
    );
}
