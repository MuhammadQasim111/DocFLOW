import { Document, DocumentStatus, Metric } from "@/types";

// Mock implementation for demo purposes
// In a real app, these would be Server Actions fetching from a database

export async function getDashboardMetrics(): Promise<Metric[]> {
    // Simulate DB delay
    await new Promise(resolve => setTimeout(resolve, 800));

    return [
        { label: 'Documents Processed', value: '1,284', trend: 12.5, description: 'Last 30 days' },
        { label: 'Credits Remaining', value: '4,150', trend: -5.2, description: '83% of monthly limit' },
        { label: 'Success Rate', value: '98.2%', trend: 0.8, description: 'Extraction accuracy' },
        { label: 'Avg Processing Time', value: '2.4s', trend: -15.0, description: 'Improved by 0.4s' },
    ];
}

export async function getRecentDocuments(): Promise<Document[]> {
    await new Promise(resolve => setTimeout(resolve, 1000));

    return [
        {
            id: "DOC-001",
            name: "Invoice_Q4_2023.pdf",
            status: "COMPLETED",
            processedAt: new Date(Date.now() - 3600000).toISOString(),
            size: "1.2 MB",
            type: "application/pdf"
        },
        {
            id: "DOC-002",
            name: "Purchase_Order_789.png",
            status: "PROCESSING",
            processedAt: new Date(Date.now() - 1200000).toISOString(),
            size: "820 KB",
            type: "image/png"
        },
        {
            id: "DOC-003",
            name: "Contract_X9.pdf",
            status: "FAILED",
            processedAt: new Date(Date.now() - 7200000).toISOString(),
            size: "4.5 MB",
            type: "application/pdf"
        },
        {
            id: "DOC-004",
            name: "Receipt_Starbucks.jpg",
            status: "COMPLETED",
            processedAt: new Date(Date.now() - 86400000).toISOString(),
            size: "150 KB",
            type: "image/jpeg"
        },
        {
            id: "DOC-005",
            name: "Inventory_Log.csv",
            status: "PENDING_REVIEW",
            processedAt: new Date(Date.now() - 43200000).toISOString(),
            size: "65 KB",
            type: "text/csv"
        }
    ];
}

export async function deleteDocumentAction(id: string) {
    // Simulate delete
    console.log(`Deleting document ${id}`);
    return { success: true };
}
