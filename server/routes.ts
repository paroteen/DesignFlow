import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Worker routes
  app.get("/api/workers", async (req, res) => {
    const workers = await storage.getAllWorkers();
    res.json(workers);
  });

  app.get("/api/workers/:workerId", async (req, res) => {
    const worker = await storage.getWorkerByWorkerId(req.params.workerId);
    if (!worker) {
      return res.status(404).json({ message: "Worker not found" });
    }
    res.json(worker);
  });

  app.post("/api/workers", async (req, res) => {
    try {
      const worker = await storage.createWorker(req.body);
      res.status(201).json(worker);
    } catch (error) {
      res.status(400).json({ message: "Failed to create worker" });
    }
  });

  app.patch("/api/workers/:id", async (req, res) => {
    const worker = await storage.updateWorker(req.params.id, req.body);
    if (!worker) {
      return res.status(404).json({ message: "Worker not found" });
    }
    res.json(worker);
  });

  // Employer routes
  app.get("/api/employers", async (req, res) => {
    const employers = await storage.getAllEmployers();
    res.json(employers);
  });

  app.get("/api/employers/:employerId", async (req, res) => {
    const employer = await storage.getEmployerByEmployerId(req.params.employerId);
    if (!employer) {
      return res.status(404).json({ message: "Employer not found" });
    }
    res.json(employer);
  });

  app.post("/api/employers", async (req, res) => {
    try {
      const employer = await storage.createEmployer(req.body);
      res.status(201).json(employer);
    } catch (error) {
      res.status(400).json({ message: "Failed to create employer" });
    }
  });

  // Background Check routes
  app.get("/api/background-checks", async (req, res) => {
    const checks = await storage.getAllBackgroundChecks();
    res.json(checks);
  });

  app.get("/api/background-checks/worker/:workerId", async (req, res) => {
    const checks = await storage.getBackgroundChecksByWorker(req.params.workerId);
    res.json(checks);
  });

  app.get("/api/background-checks/employer/:employerId", async (req, res) => {
    const checks = await storage.getBackgroundChecksByEmployer(req.params.employerId);
    res.json(checks);
  });

  app.post("/api/background-checks", async (req, res) => {
    try {
      const check = await storage.createBackgroundCheck(req.body);
      res.status(201).json(check);
    } catch (error) {
      res.status(400).json({ message: "Failed to create background check" });
    }
  });

  app.patch("/api/background-checks/:id", async (req, res) => {
    const check = await storage.updateBackgroundCheck(req.params.id, req.body);
    if (!check) {
      return res.status(404).json({ message: "Background check not found" });
    }
    res.json(check);
  });

  // Dispute routes
  app.get("/api/disputes", async (req, res) => {
    const disputes = await storage.getAllDisputes();
    res.json(disputes);
  });

  app.get("/api/disputes/worker/:workerId", async (req, res) => {
    const disputes = await storage.getDisputesByWorker(req.params.workerId);
    res.json(disputes);
  });

  app.post("/api/disputes", async (req, res) => {
    try {
      const dispute = await storage.createDispute(req.body);
      res.status(201).json(dispute);
    } catch (error) {
      res.status(400).json({ message: "Failed to create dispute" });
    }
  });

  app.patch("/api/disputes/:id", async (req, res) => {
    const dispute = await storage.updateDispute(req.params.id, req.body);
    if (!dispute) {
      return res.status(404).json({ message: "Dispute not found" });
    }
    res.json(dispute);
  });

  // Workflow Template routes
  app.get("/api/workflow-templates", async (req, res) => {
    const templates = await storage.getAllWorkflowTemplates();
    res.json(templates);
  });

  app.get("/api/workflow-templates/industry/:industry", async (req, res) => {
    const templates = await storage.getWorkflowTemplatesByIndustry(req.params.industry);
    res.json(templates);
  });

  app.get("/api/workflow-templates/:id", async (req, res) => {
    const template = await storage.getWorkflowTemplate(req.params.id);
    if (!template) {
      return res.status(404).json({ message: "Workflow template not found" });
    }
    res.json(template);
  });

  app.post("/api/workflow-templates", async (req, res) => {
    try {
      const template = await storage.createWorkflowTemplate(req.body);
      res.status(201).json(template);
    } catch (error) {
      res.status(400).json({ message: "Failed to create workflow template" });
    }
  });

  // Reviewer Case routes
  app.get("/api/reviewer-cases", async (req, res) => {
    const cases = await storage.getAllReviewerCases();
    res.json(cases);
  });

  app.get("/api/reviewer-cases/priority/:priority", async (req, res) => {
    const cases = await storage.getReviewerCasesByPriority(req.params.priority);
    res.json(cases);
  });

  app.post("/api/reviewer-cases", async (req, res) => {
    try {
      const case_ = await storage.createReviewerCase(req.body);
      res.status(201).json(case_);
    } catch (error) {
      res.status(400).json({ message: "Failed to create reviewer case" });
    }
  });

  app.patch("/api/reviewer-cases/:id", async (req, res) => {
    const case_ = await storage.updateReviewerCase(req.params.id, req.body);
    if (!case_) {
      return res.status(404).json({ message: "Reviewer case not found" });
    }
    res.json(case_);
  });

  // Analytics routes
  app.get("/api/analytics", async (req, res) => {
    const analytics = await storage.getAnalytics();
    res.json(analytics);
  });

  app.get("/api/analytics/date/:date", async (req, res) => {
    const analytics = await storage.getAnalyticsByDate(req.params.date);
    if (!analytics) {
      return res.status(404).json({ message: "Analytics not found for date" });
    }
    res.json(analytics);
  });

  app.get("/api/analytics/region/:region", async (req, res) => {
    const analytics = await storage.getAnalyticsByRegion(req.params.region);
    res.json(analytics);
  });

  const httpServer = createServer(app);
  return httpServer;
}
