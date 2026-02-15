export type UserRole = 'ADMIN' | 'EDITOR' | 'VIEWER';

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    avatar?: string;
}

export type DocumentStatus = 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'PENDING_REVIEW' | 'APPROVED';

export interface Document {
    id: string;
    name: string;
    status: DocumentStatus;
    processedAt: string;
    size: string;
    type: string;
    metadata?: Record<string, any>;
    extractedData?: ExtractedField[];
}

export interface ExtractedField {
    id: string;
    name: string;
    value: any;
    confidence: number;
    type: 'TEXT' | 'NUMBER' | 'DATE' | 'EMAIL' | 'CURRENCY';
    validationError?: string;
    position?: {
        page: number;
        bbox: [number, number, number, number];
    };
}

export interface Metric {
    label: string;
    value: string | number;
    trend?: number;
    description?: string;
}

export interface Job {
    id: string;
    documentId: string;
    documentName: string;
    status: DocumentStatus;
    startedAt: string;
    completedAt?: string;
    progress: number;
    message?: string;
}

export interface Template {
    id: string;
    name: string;
    description: string;
    fields: TemplateField[];
    category: string;
    lastUsed: string;
}

export interface TemplateField {
    id: string;
    name: string;
    type: 'TEXT' | 'NUMBER' | 'DATE' | 'EMAIL' | 'CURRENCY';
    required: boolean;
    validationRule?: string;
    extractionHint?: string;
}

export interface Integration {
    id: string;
    name: string;
    provider: 'GOOGLE_SHEETS' | 'WEBHOOK' | 'ZAPIER' | 'API';
    status: 'CONNECTED' | 'DISCONNECTED' | 'ERROR';
    lastSync?: string;
    config?: Record<string, any>;
}

export interface TeamMember {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    lastActive: string;
}
