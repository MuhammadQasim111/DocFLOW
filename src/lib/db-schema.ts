import { pgTable, text, timestamp, doublePrecision, jsonb } from 'drizzle-orm/pg-core';

export const jobs = pgTable('jobs', {
    id: text('id').primaryKey(),
    documentName: text('document_name').notNull(),
    status: text('status').notNull(), // PROCESSING, COMPLETED, FAILED, PENDING_REVIEW, APPROVED
    extractedData: jsonb('extracted_data').default([]),
    costs: doublePrecision('costs').default(0),
    extractedText: text('extracted_text'),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
});
