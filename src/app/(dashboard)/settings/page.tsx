"use client";

import React from "react";
import {
    User,
    Lock,
    Bell,
    Globe,
    CreditCard,
    ShieldCheck,
    Smartphone,
    Mail,
    Save,
    Trash2
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

export default function SettingsPage() {
    const handleSave = () => {
        toast.success("Settings saved successfully");
    };

    return (
        <div className="max-w-4xl space-y-8 pb-20">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">Settings</h1>
                <p className="text-slate-500">Manage your profile and application preferences.</p>
            </div>

            <Tabs defaultValue="general" className="w-full">
                <TabsList className="bg-slate-100 p-1 mb-8">
                    <TabsTrigger value="general" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                        <User className="mr-2 h-4 w-4" /> General
                    </TabsTrigger>
                    <TabsTrigger value="security" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                        <Lock className="mr-2 h-4 w-4" /> Security
                    </TabsTrigger>
                    <TabsTrigger value="notifications" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                        <Bell className="mr-2 h-4 w-4" /> Notifications
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="general" className="space-y-6">
                    <Card className="border-slate-200">
                        <CardHeader>
                            <CardTitle>Profile Information</CardTitle>
                            <CardDescription>Update your personal details and avatar.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center gap-6">
                                <div className="h-20 w-20 rounded-full bg-slate-100 flex items-center justify-center font-bold text-2xl text-slate-400 border">
                                    JD
                                </div>
                                <div className="space-y-2">
                                    <Button variant="outline" size="sm">Change Avatar</Button>
                                    <p className="text-xs text-slate-500">JPG, GIF or PNG. Max size of 800K</p>
                                </div>
                            </div>
                            <Separator />
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input id="name" defaultValue="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email Address</Label>
                                    <Input id="email" defaultValue="john@docflow.pro" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="company">Company</Label>
                                    <Input id="company" defaultValue="Acme Corp" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="timezone">Timezone</Label>
                                    <Input id="timezone" defaultValue="(GMT-08:00) Pacific Time" />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="justify-end bg-slate-50/50 p-4 border-t">
                            <Button onClick={handleSave} className="bg-indigo-600 hover:bg-indigo-700">
                                <Save className="mr-2 h-4 w-4" /> Save Changes
                            </Button>
                        </CardFooter>
                    </Card>
                </TabsContent>

                <TabsContent value="security" className="space-y-6">
                    <Card className="border-slate-200">
                        <CardHeader>
                            <CardTitle>Password</CardTitle>
                            <CardDescription>Change your password to keep your account secure.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="current-password">Current Password</Label>
                                <Input id="current-password" type="password" />
                            </div>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="new-password">New Password</Label>
                                    <Input id="new-password" type="password" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="confirm-password">Confirm New Password</Label>
                                    <Input id="confirm-password" type="password" />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="justify-end bg-slate-50/50 p-4 border-t">
                            <Button onClick={handleSave} variant="outline">Update Password</Button>
                        </CardFooter>
                    </Card>

                    <Card className="border-slate-200">
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="h-5 w-5 text-emerald-500" />
                                <CardTitle>Two-Factor Authentication</CardTitle>
                            </div>
                            <CardDescription>Add an extra layer of security to your account.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex items-center justify-between">
                            <div className="space-y-1">
                                <p className="text-sm font-semibold">Authenticator App</p>
                                <p className="text-xs text-slate-500">Use an app like Google Authenticator or 1Password.</p>
                            </div>
                            <Button variant="outline">Enable</Button>
                        </CardContent>
                    </Card>

                    <Card className="border-rose-100 bg-rose-50/10">
                        <CardHeader>
                            <CardTitle className="text-rose-600">Danger Zone</CardTitle>
                            <CardDescription>Irreversible actions for your account.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center justify-between">
                                <p className="text-sm">Delete your account and all data</p>
                                <Button variant="destructive" size="sm">
                                    <Trash2 className="mr-2 h-4 w-4" /> Delete Account
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="notifications" className="space-y-6">
                    <Card className="border-slate-200">
                        <CardHeader>
                            <CardTitle>Email Notifications</CardTitle>
                            <CardDescription>Decide which notifications you'd like to receive via email.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {[
                                { label: "Job Completed", description: "Get an email when a document finishes processing.", icon: Mail },
                                { label: "Low Credits", description: "Receive a warning when your credit balance is below 20%.", icon: CreditCard },
                                { label: "Team Invites", description: "Notify when a new person joins your team.", icon: User },
                                { label: "Weekly Report", description: "A summary of your document processing activity.", icon: Globe }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between">
                                    <div className="flex items-start gap-3">
                                        <div className="mt-1 h-8 w-8 rounded bg-slate-100 flex items-center justify-center text-slate-500">
                                            <item.icon size={16} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold">{item.label}</p>
                                            <p className="text-xs text-slate-500">{item.description}</p>
                                        </div>
                                    </div>
                                    <Switch defaultChecked={i < 2} />
                                </div>
                            ))}
                        </CardContent>
                        <CardFooter className="justify-end bg-slate-50/50 p-4 border-t">
                            <Button onClick={handleSave} className="bg-indigo-600 hover:bg-indigo-700">Save Preferences</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
