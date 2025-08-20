export const mockAnalyticsData = {
  today: {
    totalChecks: 12847,
    disputesFiled: 147,
    aiFalsePositives: 23,
    cleanSlateApplied: 2847,
    identityChecks: 342,
    criminalChecks: 298,
    drivingRecords: 156,
    referenceChecks: 89
  },
  regional: [
    { region: "California", count: 3247, percentage: 25.3, color: "bg-brand-blue" },
    { region: "Texas", count: 2156, percentage: 16.8, color: "bg-brand-green" },
    { region: "New York", count: 1842, percentage: 14.3, color: "bg-brand-yellow" },
    { region: "Florida", count: 1234, percentage: 9.6, color: "bg-slate-400" },
    { region: "Other States", count: 4368, percentage: 34.0, color: "bg-slate-300" }
  ],
  performance: [
    { metric: "Error Prevention Rate", value: 94.2, color: "bg-brand-green" },
    { metric: "Dispute Resolution Speed", value: 75, color: "bg-brand-blue" },
    { metric: "Customer Satisfaction", value: 96, color: "bg-brand-yellow" },
    { metric: "Compliance Score", value: 100, color: "bg-brand-green" }
  ]
};

export const mockEmployerActivity = [
  {
    id: "C-2024-9871",
    type: "completion",
    title: "Check ID: C-2024-9871",
    description: "Rideshare workflow completed",
    time: "2m ago",
    icon: "check",
    color: "bg-brand-green"
  },
  {
    id: "D-2024-4432",
    type: "dispute",
    title: "Dispute Case: D-2024-4432",
    description: "Name mismatch resolved",
    time: "15m ago",
    icon: "clock",
    color: "bg-brand-yellow"
  },
  {
    id: "workflow-update",
    type: "update",
    title: "Workflow Updated",
    description: "California Clean-Slate law applied",
    time: "1h ago",
    icon: "sync",
    color: "bg-brand-blue"
  }
];

export const mockReviewerCases = [
  {
    id: "R-2024-7341",
    priority: "high",
    description: "Name match uncertainty - multiple records found",
    status: "pending",
    time: "30m ago",
    color: "border-red-400"
  },
  {
    id: "R-2024-7340",
    priority: "medium",
    description: "Address discrepancy needs verification",
    status: "pending",
    time: "1h ago",
    color: "border-yellow-400"
  },
  {
    id: "R-2024-7339",
    priority: "low",
    description: "Clean record - routine verification",
    status: "pending",
    time: "2h ago",
    color: "border-green-400"
  }
];

export const mockReviewerActivity = [
  {
    id: "R-2024-7338",
    action: "approved",
    description: "Clean background verified",
    time: "11:23 AM",
    reviewer: "R-2024-0456",
    color: "bg-brand-green"
  },
  {
    id: "R-2024-7337",
    action: "info_requested",
    description: "Additional documentation needed",
    time: "11:18 AM",
    reviewer: "R-2024-0456",
    color: "bg-brand-yellow"
  },
  {
    id: "R-2024-7336",
    action: "rejected",
    description: "Disqualifying record found",
    time: "11:05 AM",
    reviewer: "R-2024-0456",
    color: "bg-red-500"
  },
  {
    id: "R-2024-7335",
    action: "reopened",
    description: "Worker dispute filed",
    time: "10:52 AM",
    reviewer: "R-2024-0456",
    color: "bg-brand-blue"
  }
];

export const workflowSteps = {
  rideshare: [
    {
      step: 1,
      title: "Identity Verification",
      description: "Driver's License scan + selfie match, cross-check with DMV records"
    },
    {
      step: 2,
      title: "Driving Record Check",
      description: "State DMV pull, filters for DUIs, suspensions, >3 moving violations"
    },
    {
      step: 3,
      title: "Criminal Background",
      description: "County + federal court search with Clean-Slate suppression"
    },
    {
      step: 4,
      title: "Registry Search",
      description: "National sex offender database match"
    },
    {
      step: 5,
      title: "Fairness Review",
      description: "Human-in-the-loop for ambiguous matches, 72h dispute SLA"
    }
  ]
};
