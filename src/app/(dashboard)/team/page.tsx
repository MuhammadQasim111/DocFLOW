"use client";

import React, { useState } from "react";
import {
    Users,
    UserPlus,
    MoreVertical,
    Shield,
    Mail,
    Search,
    CheckCircle2,
    Clock,
    Trash2,
    UserCheck
} from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { RoleGuard } from "@/components/layout/role-guard";
import { useAppStore } from "@/lib/store";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function TeamPage() {
    const { user: currentUser } = useAppStore();

    const [members, setMembers] = useState([
        { id: "1", name: "John Doe", email: "john@docflow.pro", role: "ADMIN", status: "Active", lastActive: "2 mins ago" },
        { id: "2", name: "Sarah Smith", email: "sarah@acme.com", role: "EDITOR", status: "Active", lastActive: "1 hour ago" },
        { id: "3", name: "Mike Johnson", email: "mike@acme.com", role: "VIEWER", status: "Active", lastActive: "5 hours ago" },
        { id: "4", name: "Alex Rivera", email: "alex@acme.com", role: "EDITOR", status: "Pending", lastActive: "Never" },
    ]);

    const handleRemoveMember = (id: string, name: string) => {
        setMembers(prev => prev.filter(m => m.id !== id));
        toast.success(`Removed ${name} from the team`);
    };

    const getRoleBadge = (role: string) => {
        switch (role) {
            case 'ADMIN': return <Badge className="bg-slate-900 text-white border-transparent">Admin</Badge>;
            case 'EDITOR': return <Badge variant="secondary" className="bg-indigo-50 text-indigo-700 border-indigo-100">Editor</Badge>;
            case 'VIEWER': return <Badge variant="outline" className="text-slate-500">Viewer</Badge>;
            default: return null;
        }
    };

    return (
        <RoleGuard allowedRoles={['ADMIN']}>
            <div className="space-y-8 pb-20">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Team Management</h1>
                        <p className="text-slate-500">Manage your team members and their access levels.</p>
                    </div>
                    <Button className="bg-indigo-600 hover:bg-indigo-700 shadow-md">
                        <UserPlus className="mr-2 h-4 w-4" /> Invite Member
                    </Button>
                </div>

                <div className="grid gap-6 md:grid-cols-4">
                    <div className="md:col-span-3 space-y-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <Input
                                placeholder="Search by name or email..."
                                className="pl-10 bg-white border-slate-200"
                            />
                        </div>

                        <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
                            <Table>
                                <TableHeader className="bg-slate-50">
                                    <TableRow>
                                        <TableHead>Member</TableHead>
                                        <TableHead>Role</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Last Active</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {members.map((m) => (
                                        <TableRow key={m.id} className="group hover:bg-slate-50/50">
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <div className="h-9 w-9 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 text-xs">
                                                        {m.name.split(' ').map(n => n[0]).join('')}
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="font-semibold text-slate-900">{m.name}</span>
                                                        <span className="text-xs text-slate-500">{m.email}</span>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>{getRoleBadge(m.role)}</TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-1.5">
                                                    <div className={cn(
                                                        "h-1.5 w-1.5 rounded-full",
                                                        m.status === 'Active' ? "bg-emerald-500" : "bg-amber-400"
                                                    )} />
                                                    <span className="text-sm font-medium text-slate-600">{m.status}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-sm text-slate-500">{m.lastActive}</TableCell>
                                            <TableCell className="text-right">
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500">
                                                            <MoreVertical size={16} />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem className="cursor-pointer">
                                                            <UserCheck className="mr-2 h-4 w-4" /> Change Role
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem className="cursor-pointer">
                                                            <Mail className="mr-2 h-4 w-4" /> Resend Invite
                                                        </DropdownMenuItem>
                                                        {m.id !== currentUser?.id && (
                                                            <DropdownMenuItem
                                                                className="cursor-pointer text-rose-600 focus:text-rose-600 focus:bg-rose-50"
                                                                onClick={() => handleRemoveMember(m.id, m.name)}
                                                            >
                                                                <Trash2 className="mr-2 h-4 w-4" /> Remove member
                                                            </DropdownMenuItem>
                                                        )}
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="p-6 bg-indigo-50 border border-indigo-100 rounded-2xl relative overflow-hidden">
                            <div className="relative z-10">
                                <Shield className="h-8 w-8 text-indigo-600 mb-4" />
                                <h4 className="font-bold text-indigo-900">Permissions Guide</h4>
                                <p className="text-xs text-indigo-700 mt-2 leading-relaxed">
                                    Admins have full access. Editors can upload and extract data but cannot manage billing or the team.
                                </p>
                                <Button variant="link" className="text-indigo-600 text-xs font-bold p-0 mt-4 h-auto">
                                    Learn more about RBAC
                                </Button>
                            </div>
                            <div className="absolute -bottom-6 -right-6 opacity-5 rotate-12">
                                <Shield size={120} />
                            </div>
                        </div>

                        <div className="p-6 bg-white border border-slate-200 rounded-2xl">
                            <h4 className="font-bold text-slate-900 flex items-center gap-2">
                                <Clock className="h-4 w-4 text-slate-400" />
                                Recent Activity
                            </h4>
                            <div className="mt-4 space-y-4">
                                {[
                                    { user: "Sarah", action: "approved a job", time: "10m ago" },
                                    { user: "John", action: "invited Alex", time: "2h ago" },
                                    { user: "Mike", action: "updated a template", time: "5h ago" }
                                ].map((act, i) => (
                                    <div key={i} className="flex gap-3 text-xs">
                                        <div className="w-1 h-auto bg-slate-100 rounded-full" />
                                        <div>
                                            <span className="font-bold text-slate-900">{act.user}</span>
                                            <span className="text-slate-500 ml-1">{act.action}</span>
                                            <div className="text-[10px] text-slate-400 mt-0.5">{act.time}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </RoleGuard>
    );
}
