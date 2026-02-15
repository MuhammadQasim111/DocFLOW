"use client";

import React from "react";
import { useAppStore } from "@/lib/store";
import { UserRole } from "@/types";
import { ROLE_PERMISSIONS } from "@/lib/constants";
import { AlertCircle, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

interface RoleGuardProps {
    children: React.ReactNode;
    allowedRoles?: UserRole[];
    permission?: string;
    fallback?: React.ReactNode;
}

export function RoleGuard({
    children,
    allowedRoles,
    permission,
    fallback
}: RoleGuardProps) {
    const { userRole } = useAppStore();
    const router = useRouter();

    const hasRole = allowedRoles ? userRole && allowedRoles.includes(userRole) : true;

    // Basic permission check (simplified)
    const hasPermission = permission ?
        (userRole === 'ADMIN' || (userRole && ROLE_PERMISSIONS[userRole]?.includes(permission))) :
        true;

    if (!hasRole || !hasPermission) {
        if (fallback) return <>{fallback}</>;

        return (
            <div className="flex flex-col items-center justify-center p-12 text-center bg-white border border-slate-200 rounded-2xl shadow-sm">
                <div className="h-16 w-16 rounded-full bg-rose-50 flex items-center justify-center mb-4">
                    <Lock className="h-8 w-8 text-rose-500" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Access Restricted</h3>
                <p className="text-slate-500 mt-2 max-w-sm">
                    You don't have the necessary permissions to view this section. Please contact your administrator if you believe this is an error.
                </p>
                <Button
                    variant="outline"
                    className="mt-6 border-slate-200"
                    onClick={() => router.push('/dashboard')}
                >
                    Return to Dashboard
                </Button>
            </div>
        );
    }

    return <>{children}</>;
}
