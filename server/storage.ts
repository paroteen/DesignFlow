import { 
  type User, 
  type InsertUser,
  type Worker,
  type InsertWorker,
  type Employer,
  type InsertEmployer,
  type BackgroundCheck,
  type InsertBackgroundCheck,
  type Dispute,
  type InsertDispute,
  type WorkflowTemplate,
  type InsertWorkflowTemplate,
  type ReviewerCase,
  type InsertReviewerCase,
  type Analytics
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Workers
  getWorker(id: string): Promise<Worker | undefined>;
  getWorkerByWorkerId(workerId: string): Promise<Worker | undefined>;
  createWorker(worker: InsertWorker): Promise<Worker>;
  updateWorker(id: string, updates: Partial<Worker>): Promise<Worker | undefined>;
  getAllWorkers(): Promise<Worker[]>;

  // Employers
  getEmployer(id: string): Promise<Employer | undefined>;
  getEmployerByEmployerId(employerId: string): Promise<Employer | undefined>;
  createEmployer(employer: InsertEmployer): Promise<Employer>;
  updateEmployer(id: string, updates: Partial<Employer>): Promise<Employer | undefined>;
  getAllEmployers(): Promise<Employer[]>;

  // Background Checks
  getBackgroundCheck(id: string): Promise<BackgroundCheck | undefined>;
  getBackgroundChecksByWorker(workerId: string): Promise<BackgroundCheck[]>;
  getBackgroundChecksByEmployer(employerId: string): Promise<BackgroundCheck[]>;
  createBackgroundCheck(check: InsertBackgroundCheck): Promise<BackgroundCheck>;
  updateBackgroundCheck(id: string, updates: Partial<BackgroundCheck>): Promise<BackgroundCheck | undefined>;
  getAllBackgroundChecks(): Promise<BackgroundCheck[]>;

  // Disputes
  getDispute(id: string): Promise<Dispute | undefined>;
  getDisputesByWorker(workerId: string): Promise<Dispute[]>;
  createDispute(dispute: InsertDispute): Promise<Dispute>;
  updateDispute(id: string, updates: Partial<Dispute>): Promise<Dispute | undefined>;
  getAllDisputes(): Promise<Dispute[]>;

  // Workflow Templates
  getWorkflowTemplate(id: string): Promise<WorkflowTemplate | undefined>;
  getWorkflowTemplatesByIndustry(industry: string): Promise<WorkflowTemplate[]>;
  createWorkflowTemplate(template: InsertWorkflowTemplate): Promise<WorkflowTemplate>;
  getAllWorkflowTemplates(): Promise<WorkflowTemplate[]>;

  // Reviewer Cases
  getReviewerCase(id: string): Promise<ReviewerCase | undefined>;
  getReviewerCasesByPriority(priority: string): Promise<ReviewerCase[]>;
  createReviewerCase(case_: InsertReviewerCase): Promise<ReviewerCase>;
  updateReviewerCase(id: string, updates: Partial<ReviewerCase>): Promise<ReviewerCase | undefined>;
  getAllReviewerCases(): Promise<ReviewerCase[]>;

  // Analytics
  getAnalytics(): Promise<Analytics[]>;
  getAnalyticsByDate(date: string): Promise<Analytics | undefined>;
  getAnalyticsByRegion(region: string): Promise<Analytics[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private workers: Map<string, Worker>;
  private employers: Map<string, Employer>;
  private backgroundChecks: Map<string, BackgroundCheck>;
  private disputes: Map<string, Dispute>;
  private workflowTemplates: Map<string, WorkflowTemplate>;
  private reviewerCases: Map<string, ReviewerCase>;
  private analytics: Map<string, Analytics>;

  constructor() {
    this.users = new Map();
    this.workers = new Map();
    this.employers = new Map();
    this.backgroundChecks = new Map();
    this.disputes = new Map();
    this.workflowTemplates = new Map();
    this.reviewerCases = new Map();
    this.analytics = new Map();

    // Initialize with sample data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample workflow templates
    const rideshareTemplate: WorkflowTemplate = {
      id: randomUUID(),
      name: "Rideshare Screening",
      industry: "Gig Economy",
      description: "Complete workflow for rideshare driver screening",
      steps: [
        { name: "Identity Verification", description: "Driver's License scan + selfie match" },
        { name: "Driving Record Check", description: "State DMV pull" },
        { name: "Criminal Background", description: "County + federal court search" },
        { name: "Sex Offender Registry", description: "National database match" },
        { name: "Fairness Review", description: "Human-in-the-loop verification" }
      ],
      estimatedTime: "24-48 hours",
      cost: 1500,
      authorId: "C-2024-0198",
      badges: ["✅ Fairness Certified", "⚖️ Clean-Slate", "🔄 Auto-Update"],
      adoptionCount: 2847,
      createdAt: new Date()
    };

    const healthcareTemplate: WorkflowTemplate = {
      id: randomUUID(),
      name: "Healthcare Assistant",
      industry: "Healthcare",
      description: "Enhanced screening for healthcare workers",
      steps: [
        { name: "Enhanced ID Verification", description: "Multi-point identity confirmation" },
        { name: "Criminal + Healthcare DB", description: "Specialized database checks" },
        { name: "Professional References", description: "Healthcare industry references" },
        { name: "Drug Screening", description: "Standard healthcare drug test" },
        { name: "License Verification", description: "Professional license validation" }
      ],
      estimatedTime: "3-5 days",
      cost: 3200,
      authorId: "C-2024-0198",
      badges: ["✅ Fairness Certified", "⚖️ Clean-Slate", "🔄 Auto-Update"],
      adoptionCount: 1423,
      createdAt: new Date()
    };

    const deliveryTemplate: WorkflowTemplate = {
      id: randomUUID(),
      name: "Delivery Driver",
      industry: "Delivery",
      description: "Fast-track screening for delivery drivers",
      steps: [
        { name: "Identity + Address", description: "Basic identity and address verification" },
        { name: "Driving Record Check", description: "DMV record verification" },
        { name: "Criminal Background", description: "Standard criminal background check" },
        { name: "Vehicle Insurance", description: "Insurance verification" },
        { name: "Final Review", description: "Automated review and approval" }
      ],
      estimatedTime: "24-48 hours",
      cost: 1800,
      authorId: "C-2024-0198",
      badges: ["✅ Fairness Certified", "⚖️ Clean-Slate", "🔄 Auto-Update"],
      adoptionCount: 3156,
      createdAt: new Date()
    };

    this.workflowTemplates.set(rideshareTemplate.id, rideshareTemplate);
    this.workflowTemplates.set(healthcareTemplate.id, healthcareTemplate);
    this.workflowTemplates.set(deliveryTemplate.id, deliveryTemplate);

    // Sample analytics data
    const todayAnalytics: Analytics = {
      id: randomUUID(),
      date: new Date(),
      totalChecks: 12847,
      disputesFiled: 147,
      aiFalsePositives: 23,
      cleanSlateApplied: 2847,
      identityChecks: 342,
      criminalChecks: 298,
      drivingRecords: 156,
      referenceChecks: 89,
      region: "National"
    };

    this.analytics.set(todayAnalytics.id, todayAnalytics);

    // Sample worker
    const sampleWorker: Worker = {
      id: randomUUID(),
      userId: randomUUID(),
      workerId: "W-2024-8847",
      status: "in_progress",
      progress: 65,
      fairPassCode: "MFP-8847-VLD",
      cleanSlateApplied: true,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.workers.set(sampleWorker.id, sampleWorker);

    // Sample employer
    const sampleEmployer: Employer = {
      id: randomUUID(),
      userId: randomUUID(),
      employerId: "E-2024-1203",
      companyName: "Healthcare Staffing Solutions",
      industry: "Healthcare",
      activeChecks: 247,
      errorSaveRate: 94,
      avgResolutionTime: 18,
      createdAt: new Date()
    };

    this.employers.set(sampleEmployer.id, sampleEmployer);

    // Sample background check
    const sampleCheck: BackgroundCheck = {
      id: randomUUID(),
      checkId: "C-2024-9871",
      workerId: sampleWorker.id,
      employerId: sampleEmployer.id,
      workflowType: "rideshare",
      status: "in_progress",
      steps: [
        { name: "Identity Verification", completed: true },
        { name: "DMV Record", completed: true },
        { name: "Criminal Background", completed: false },
        { name: "Registry Search", completed: false },
        { name: "Fairness Review", completed: false }
      ],
      completedSteps: 2,
      totalSteps: 5,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.backgroundChecks.set(sampleCheck.id, sampleCheck);

    // Sample reviewer cases
    const reviewerCase1: ReviewerCase = {
      id: randomUUID(),
      caseId: "R-2024-7341",
      checkId: sampleCheck.id,
      reviewerId: "R-2024-0456",
      priority: "high",
      description: "Name match uncertainty - multiple records found",
      status: "pending",
      createdAt: new Date()
    };

    const reviewerCase2: ReviewerCase = {
      id: randomUUID(),
      caseId: "R-2024-7340",
      checkId: sampleCheck.id,
      reviewerId: "R-2024-0456",
      priority: "medium",
      description: "Address discrepancy needs verification",
      status: "pending",
      createdAt: new Date()
    };

    this.reviewerCases.set(reviewerCase1.id, reviewerCase1);
    this.reviewerCases.set(reviewerCase2.id, reviewerCase2);
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  // Worker methods
  async getWorker(id: string): Promise<Worker | undefined> {
    return this.workers.get(id);
  }

  async getWorkerByWorkerId(workerId: string): Promise<Worker | undefined> {
    return Array.from(this.workers.values()).find(worker => worker.workerId === workerId);
  }

  async createWorker(insertWorker: InsertWorker): Promise<Worker> {
    const id = randomUUID();
    const worker: Worker = {
      ...insertWorker,
      id,
      userId: randomUUID(),
      fairPassCode: null,
      cleanSlateApplied: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.workers.set(id, worker);
    return worker;
  }

  async updateWorker(id: string, updates: Partial<Worker>): Promise<Worker | undefined> {
    const worker = this.workers.get(id);
    if (!worker) return undefined;
    
    const updatedWorker = { ...worker, ...updates, updatedAt: new Date() };
    this.workers.set(id, updatedWorker);
    return updatedWorker;
  }

  async getAllWorkers(): Promise<Worker[]> {
    return Array.from(this.workers.values());
  }

  // Employer methods
  async getEmployer(id: string): Promise<Employer | undefined> {
    return this.employers.get(id);
  }

  async getEmployerByEmployerId(employerId: string): Promise<Employer | undefined> {
    return Array.from(this.employers.values()).find(employer => employer.employerId === employerId);
  }

  async createEmployer(insertEmployer: InsertEmployer): Promise<Employer> {
    const id = randomUUID();
    const employer: Employer = {
      ...insertEmployer,
      id,
      userId: randomUUID(),
      industry: insertEmployer.industry || null,
      activeChecks: 0,
      errorSaveRate: 0,
      avgResolutionTime: 0,
      createdAt: new Date()
    };
    this.employers.set(id, employer);
    return employer;
  }

  async updateEmployer(id: string, updates: Partial<Employer>): Promise<Employer | undefined> {
    const employer = this.employers.get(id);
    if (!employer) return undefined;
    
    const updatedEmployer = { ...employer, ...updates };
    this.employers.set(id, updatedEmployer);
    return updatedEmployer;
  }

  async getAllEmployers(): Promise<Employer[]> {
    return Array.from(this.employers.values());
  }

  // Background Check methods
  async getBackgroundCheck(id: string): Promise<BackgroundCheck | undefined> {
    return this.backgroundChecks.get(id);
  }

  async getBackgroundChecksByWorker(workerId: string): Promise<BackgroundCheck[]> {
    return Array.from(this.backgroundChecks.values()).filter(check => check.workerId === workerId);
  }

  async getBackgroundChecksByEmployer(employerId: string): Promise<BackgroundCheck[]> {
    return Array.from(this.backgroundChecks.values()).filter(check => check.employerId === employerId);
  }

  async createBackgroundCheck(insertCheck: InsertBackgroundCheck): Promise<BackgroundCheck> {
    const id = randomUUID();
    const check: BackgroundCheck = {
      ...insertCheck,
      id,
      workerId: null,
      employerId: null,
      steps: null,
      completedSteps: 0,
      totalSteps: 5,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.backgroundChecks.set(id, check);
    return check;
  }

  async updateBackgroundCheck(id: string, updates: Partial<BackgroundCheck>): Promise<BackgroundCheck | undefined> {
    const check = this.backgroundChecks.get(id);
    if (!check) return undefined;
    
    const updatedCheck = { ...check, ...updates, updatedAt: new Date() };
    this.backgroundChecks.set(id, updatedCheck);
    return updatedCheck;
  }

  async getAllBackgroundChecks(): Promise<BackgroundCheck[]> {
    return Array.from(this.backgroundChecks.values());
  }

  // Dispute methods
  async getDispute(id: string): Promise<Dispute | undefined> {
    return this.disputes.get(id);
  }

  async getDisputesByWorker(workerId: string): Promise<Dispute[]> {
    return Array.from(this.disputes.values()).filter(dispute => dispute.workerId === workerId);
  }

  async createDispute(insertDispute: InsertDispute): Promise<Dispute> {
    const id = randomUUID();
    const dispute: Dispute = {
      ...insertDispute,
      id,
      checkId: null,
      workerId: null,
      status: "filed",
      resolution: null,
      filedAt: new Date(),
      resolvedAt: null
    };
    this.disputes.set(id, dispute);
    return dispute;
  }

  async updateDispute(id: string, updates: Partial<Dispute>): Promise<Dispute | undefined> {
    const dispute = this.disputes.get(id);
    if (!dispute) return undefined;
    
    const updatedDispute = { ...dispute, ...updates };
    this.disputes.set(id, updatedDispute);
    return updatedDispute;
  }

  async getAllDisputes(): Promise<Dispute[]> {
    return Array.from(this.disputes.values());
  }

  // Workflow Template methods
  async getWorkflowTemplate(id: string): Promise<WorkflowTemplate | undefined> {
    return this.workflowTemplates.get(id);
  }

  async getWorkflowTemplatesByIndustry(industry: string): Promise<WorkflowTemplate[]> {
    return Array.from(this.workflowTemplates.values()).filter(template => template.industry === industry);
  }

  async createWorkflowTemplate(insertTemplate: InsertWorkflowTemplate): Promise<WorkflowTemplate> {
    const id = randomUUID();
    const template: WorkflowTemplate = {
      ...insertTemplate,
      id,
      authorId: null,
      badges: null,
      adoptionCount: 0,
      createdAt: new Date()
    };
    this.workflowTemplates.set(id, template);
    return template;
  }

  async getAllWorkflowTemplates(): Promise<WorkflowTemplate[]> {
    return Array.from(this.workflowTemplates.values());
  }

  // Reviewer Case methods
  async getReviewerCase(id: string): Promise<ReviewerCase | undefined> {
    return this.reviewerCases.get(id);
  }

  async getReviewerCasesByPriority(priority: string): Promise<ReviewerCase[]> {
    return Array.from(this.reviewerCases.values()).filter(case_ => case_.priority === priority);
  }

  async createReviewerCase(insertCase: InsertReviewerCase): Promise<ReviewerCase> {
    const id = randomUUID();
    const case_: ReviewerCase = {
      ...insertCase,
      id,
      checkId: null,
      reviewerId: null,
      status: "pending",
      reviewedAt: null,
      createdAt: new Date()
    };
    this.reviewerCases.set(id, case_);
    return case_;
  }

  async updateReviewerCase(id: string, updates: Partial<ReviewerCase>): Promise<ReviewerCase | undefined> {
    const case_ = this.reviewerCases.get(id);
    if (!case_) return undefined;
    
    const updatedCase = { ...case_, ...updates };
    this.reviewerCases.set(id, updatedCase);
    return updatedCase;
  }

  async getAllReviewerCases(): Promise<ReviewerCase[]> {
    return Array.from(this.reviewerCases.values());
  }

  // Analytics methods
  async getAnalytics(): Promise<Analytics[]> {
    return Array.from(this.analytics.values());
  }

  async getAnalyticsByDate(date: string): Promise<Analytics | undefined> {
    return Array.from(this.analytics.values()).find(analytics => 
      analytics.date?.toDateString() === new Date(date).toDateString()
    );
  }

  async getAnalyticsByRegion(region: string): Promise<Analytics[]> {
    return Array.from(this.analytics.values()).filter(analytics => analytics.region === region);
  }
}

export const storage = new MemStorage();
