import {
    LayoutDashboard,
    Upload,
    ListChecks,
    FileText,
    Plug,
    CreditCard,
    Users,
    Settings
} from 'lucide-react';

export const NAVIGATION_ITEMS = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Upload', href: '/upload', icon: Upload },
    { name: 'Jobs', href: '/jobs', icon: ListChecks },
    { name: 'Templates', href: '/templates', icon: FileText },
    { name: 'Integrations', href: '/integrations', icon: Plug },
    { name: 'Billing', href: '/billing', icon: CreditCard },
    { name: 'Team', href: '/team', icon: Users },
    { name: 'Settings', href: '/settings', icon: Settings },
];

export const ROLE_PERMISSIONS = {
    ADMIN: ['*'],
    EDITOR: ['VIEW_DASHBOARD', 'UPLOAD', 'VIEW_JOBS', 'EDIT_JOBS', 'VIEW_TEMPLATES', 'EDIT_TEMPLATES', 'VIEW_INTEGRATIONS', 'VIEW_SETTINGS'],
    VIEWER: ['VIEW_DASHBOARD', 'VIEW_JOBS', 'VIEW_TEMPLATES', 'VIEW_INTEGRATIONS'],
};
