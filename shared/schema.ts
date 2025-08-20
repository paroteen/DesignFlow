import { text, integer, timestamp, boolean, serial, pgTable } from 'drizzle-orm/pg-core';
import { createInsertSchema } from 'drizzle-zod';
import { z } from 'zod';

// Users table
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  userId: text('user_id').notNull().unique(),
  email: text('email').notNull(),
  userType: text('user_type').notNull(), // 'worker', 'employer', 'reviewer'
  name: text('name').notNull(),
  profileComplete: boolean('profile_complete').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});

// Background checks table
export const backgroundChecks = pgTable('background_checks', {
  id: serial('id').primaryKey(),
  checkId: text('check_id').notNull().unique(),
  workerId: text('worker_id').notNull(),
  employerId: text('employer_id').notNull(),
  workflowType: text('workflow_type').notNull(), // 'rideshare', 'healthcare', 'delivery'
  status: text('status').notNull(), // 'pending', 'in-progress', 'completed', 'disputed'
  progressSteps: text('progress_steps').array().default([]),
  completedSteps: text('completed_steps').array().default([]),
  results: text('results'),
  disputeId: text('dispute_id'),
  createdAt: timestamp('created_at').defaultNow(),
  completedAt: timestamp('completed_at'),
});

// Disputes table
export const disputes = pgTable('disputes', {
  id: serial('id').primaryKey(),
  disputeId: text('dispute_id').notNull().unique(),
  checkId: text('check_id').notNull(),
  workerId: text('worker_id').notNull(),
  status: text('status').notNull(), // 'pending', 'under-review', 'resolved'
  description: text('description').notNull(),
  supportingDocs: text('supporting_docs').array().default([]),
  resolution: text('resolution'),
  resolutionDate: timestamp('resolution_date'),
  createdAt: timestamp('created_at').defaultNow(),
});

// Workflow templates table
export const workflowTemplates = pgTable('workflow_templates', {
  id: serial('id').primaryKey(),
  templateId: text('template_id').notNull().unique(),
  name: text('name').notNull(),
  industry: text('industry').notNull(),
  description: text('description').notNull(),
  steps: text('steps').array().notNull(),
  cost: integer('cost').notNull(),
  turnaroundTime: text('turnaround_time').notNull(),
  badges: text('badges').array().default([]),
  authorId: text('author_id'),
  isActive: boolean('is_active').default(true),
  adoptionCount: integer('adoption_count').default(0),
  createdAt: timestamp('created_at').defaultNow(),
});

// Employer workflows (adopted templates)
export const employerWorkflows = pgTable('employer_workflows', {
  id: serial('id').primaryKey(),
  workflowId: text('workflow_id').notNull().unique(),
  employerId: text('employer_id').notNull(),
  templateId: text('template_id').notNull(),
  customizations: text('customizations'),
  isActive: boolean('is_active').default(true),
  adoptedAt: timestamp('adopted_at').defaultNow(),
});

// Analytics data
export const analytics = pgTable('analytics', {
  id: serial('id').primaryKey(),
  date: text('date').notNull(),
  totalChecks: integer('total_checks').default(0),
  completedChecks: integer('completed_checks').default(0),
  disputesFiled: integer('disputes_filed').default(0),
  aiFalsePositives: integer('ai_false_positives').default(0),
  averageResolutionTime: integer('average_resolution_time').default(0),
  cleanSlateApplications: integer('clean_slate_applications').default(0),
  region: text('region').default('US'),
  category: text('category').default('all'),
});

// MyFairPass profiles
export const fairPassProfiles = pgTable('fair_pass_profiles', {
  id: serial('id').primaryKey(),
  profileId: text('profile_id').notNull().unique(),
  workerId: text('worker_id').notNull(),
  verifiedStatus: boolean('verified_status').default(false),
  badges: text('badges').array().default([]),
  qrCode: text('qr_code'),
  shareableLink: text('shareable_link'),
  expiryDate: timestamp('expiry_date'),
  createdAt: timestamp('created_at').defaultNow(),
});

// Review queue for operations
export const reviewQueue = pgTable('review_queue', {
  id: serial('id').primaryKey(),
  queueId: text('queue_id').notNull().unique(),
  checkId: text('check_id').notNull(),
  flaggedReason: text('flagged_reason').notNull(),
  priority: text('priority').default('medium'), // 'high', 'medium', 'low'
  assignedReviewerId: text('assigned_reviewer_id'),
  status: text('status').default('pending'), // 'pending', 'in-review', 'completed'
  reviewNotes: text('review_notes'),
  decision: text('decision'), // 'approve', 'reject', 'request-clarification'
  createdAt: timestamp('created_at').defaultNow(),
  reviewedAt: timestamp('reviewed_at'),
});

// Testimonials table
export const testimonials = pgTable('testimonials', {
  id: serial('id').primaryKey(),
  testimonialId: text('testimonial_id').notNull().unique(),
  userId: text('user_id').notNull(),
  userType: text('user_type').notNull(), // 'worker', 'employer'
  rating: integer('rating').notNull(), // 1-5 stars
  title: text('title').notNull(),
  content: text('content').notNull(),
  company: text('company'),
  jobTitle: text('job_title'),
  isPublic: boolean('is_public').default(true),
  isFeatured: boolean('is_featured').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });
export const insertBackgroundCheckSchema = createInsertSchema(backgroundChecks).omit({ id: true, createdAt: true });
export const insertDisputeSchema = createInsertSchema(disputes).omit({ id: true, createdAt: true });
export const insertWorkflowTemplateSchema = createInsertSchema(workflowTemplates).omit({ id: true, createdAt: true });
export const insertEmployerWorkflowSchema = createInsertSchema(employerWorkflows).omit({ id: true, adoptedAt: true });
export const insertAnalyticsSchema = createInsertSchema(analytics).omit({ id: true });
export const insertFairPassProfileSchema = createInsertSchema(fairPassProfiles).omit({ id: true, createdAt: true });
export const insertReviewQueueSchema = createInsertSchema(reviewQueue).omit({ id: true, createdAt: true });
export const insertTestimonialSchema = createInsertSchema(testimonials).omit({ id: true, createdAt: true });

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type BackgroundCheck = typeof backgroundChecks.$inferSelect;
export type InsertBackgroundCheck = z.infer<typeof insertBackgroundCheckSchema>;
export type Dispute = typeof disputes.$inferSelect;
export type InsertDispute = z.infer<typeof insertDisputeSchema>;
export type WorkflowTemplate = typeof workflowTemplates.$inferSelect;
export type InsertWorkflowTemplate = z.infer<typeof insertWorkflowTemplateSchema>;
export type EmployerWorkflow = typeof employerWorkflows.$inferSelect;
export type InsertEmployerWorkflow = z.infer<typeof insertEmployerWorkflowSchema>;
export type Analytics = typeof analytics.$inferSelect;
export type InsertAnalytics = z.infer<typeof insertAnalyticsSchema>;
export type FairPassProfile = typeof fairPassProfiles.$inferSelect;
export type InsertFairPassProfile = z.infer<typeof insertFairPassProfileSchema>;
export type ReviewQueue = typeof reviewQueue.$inferSelect;
export type InsertReviewQueue = z.infer<typeof insertReviewQueueSchema>;