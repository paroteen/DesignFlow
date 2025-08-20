import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("worker"), // worker, employer, reviewer
  createdAt: timestamp("created_at").defaultNow(),
});

export const workers = pgTable("workers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  workerId: text("worker_id").notNull().unique(),
  status: text("status").notNull().default("pending"), // pending, in_progress, completed, disputed
  progress: integer("progress").default(0),
  fairPassCode: text("fair_pass_code"),
  cleanSlateApplied: boolean("clean_slate_applied").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const employers = pgTable("employers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  employerId: text("employer_id").notNull().unique(),
  companyName: text("company_name").notNull(),
  industry: text("industry"),
  activeChecks: integer("active_checks").default(0),
  errorSaveRate: integer("error_save_rate").default(0),
  avgResolutionTime: integer("avg_resolution_time").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const backgroundChecks = pgTable("background_checks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  checkId: text("check_id").notNull().unique(),
  workerId: varchar("worker_id").references(() => workers.id),
  employerId: varchar("employer_id").references(() => employers.id),
  workflowType: text("workflow_type").notNull(), // rideshare, healthcare, delivery
  status: text("status").notNull().default("pending"),
  steps: jsonb("steps"), // array of check steps
  completedSteps: integer("completed_steps").default(0),
  totalSteps: integer("total_steps").default(5),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const disputes = pgTable("disputes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  disputeId: text("dispute_id").notNull().unique(),
  checkId: varchar("check_id").references(() => backgroundChecks.id),
  workerId: varchar("worker_id").references(() => workers.id),
  reason: text("reason").notNull(),
  status: text("status").notNull().default("filed"), // filed, under_review, resolved
  resolution: text("resolution"),
  filedAt: timestamp("filed_at").defaultNow(),
  resolvedAt: timestamp("resolved_at"),
});

export const workflowTemplates = pgTable("workflow_templates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  industry: text("industry").notNull(),
  description: text("description"),
  steps: jsonb("steps"),
  estimatedTime: text("estimated_time"),
  cost: integer("cost"), // in cents
  authorId: text("author_id"),
  badges: jsonb("badges"), // array of badge strings
  adoptionCount: integer("adoption_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const reviewerCases = pgTable("reviewer_cases", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  caseId: text("case_id").notNull().unique(),
  checkId: varchar("check_id").references(() => backgroundChecks.id),
  reviewerId: text("reviewer_id"),
  priority: text("priority").notNull().default("medium"), // low, medium, high
  description: text("description").notNull(),
  status: text("status").notNull().default("pending"), // pending, approved, rejected, info_requested
  reviewedAt: timestamp("reviewed_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const analytics = pgTable("analytics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: timestamp("date").defaultNow(),
  totalChecks: integer("total_checks").default(0),
  disputesFiled: integer("disputes_filed").default(0),
  aiFalsePositives: integer("ai_false_positives").default(0),
  cleanSlateApplied: integer("clean_slate_applied").default(0),
  identityChecks: integer("identity_checks").default(0),
  criminalChecks: integer("criminal_checks").default(0),
  drivingRecords: integer("driving_records").default(0),
  referenceChecks: integer("reference_checks").default(0),
  region: text("region"),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  role: true,
});

export const insertWorkerSchema = createInsertSchema(workers).pick({
  workerId: true,
  status: true,
  progress: true,
});

export const insertEmployerSchema = createInsertSchema(employers).pick({
  employerId: true,
  companyName: true,
  industry: true,
});

export const insertBackgroundCheckSchema = createInsertSchema(backgroundChecks).pick({
  checkId: true,
  workflowType: true,
  status: true,
});

export const insertDisputeSchema = createInsertSchema(disputes).pick({
  disputeId: true,
  reason: true,
});

export const insertWorkflowTemplateSchema = createInsertSchema(workflowTemplates).pick({
  name: true,
  industry: true,
  description: true,
  steps: true,
  estimatedTime: true,
  cost: true,
});

export const insertReviewerCaseSchema = createInsertSchema(reviewerCases).pick({
  caseId: true,
  priority: true,
  description: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertWorker = z.infer<typeof insertWorkerSchema>;
export type Worker = typeof workers.$inferSelect;
export type InsertEmployer = z.infer<typeof insertEmployerSchema>;
export type Employer = typeof employers.$inferSelect;
export type InsertBackgroundCheck = z.infer<typeof insertBackgroundCheckSchema>;
export type BackgroundCheck = typeof backgroundChecks.$inferSelect;
export type InsertDispute = z.infer<typeof insertDisputeSchema>;
export type Dispute = typeof disputes.$inferSelect;
export type InsertWorkflowTemplate = z.infer<typeof insertWorkflowTemplateSchema>;
export type WorkflowTemplate = typeof workflowTemplates.$inferSelect;
export type InsertReviewerCase = z.infer<typeof insertReviewerCaseSchema>;
export type ReviewerCase = typeof reviewerCases.$inferSelect;
export type Analytics = typeof analytics.$inferSelect;
