export type AppRole = "proponent" | "scrutiny" | "mom" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  organization: string;
  role: AppRole;
}

export interface Application {
  id: string;
  projectName: string;
  projectType: string;
  applicant: string;
  organization: string;
  state: string;
  district: string;
  status: "draft" | "submitted" | "under_scrutiny" | "meeting_scheduled" | "approved" | "rejected" | "resubmit";
  submittedAt: string;
  updatedAt: string;
  documents: { name: string; type: string; uploaded: boolean }[];
  fee: number;
  paymentStatus: "pending" | "paid";
}

export interface Meeting {
  id: string;
  title: string;
  applicationId: string;
  projectName: string;
  date: string;
  status: "scheduled" | "in_progress" | "completed";
  attendees: string[];
  gist?: string;
}

export interface LogEntry {
  id: string;
  action: string;
  user: string;
  role: AppRole;
  timestamp: string;
  details: string;
}

export const mockUsers: User[] = [
  { id: "u1", name: "Rajesh Kumar", email: "rajesh@greeninfra.in", organization: "Green Infra Pvt Ltd", role: "proponent" },
  { id: "u2", name: "Dr. Priya Sharma", email: "priya@moefcc.gov.in", organization: "MoEFCC", role: "scrutiny" },
  { id: "u3", name: "Amit Patel", email: "amit@moefcc.gov.in", organization: "MoEFCC", role: "mom" },
  { id: "u4", name: "Sunita Reddy", email: "sunita@moefcc.gov.in", organization: "MoEFCC", role: "admin" },
  { id: "u5", name: "Vikram Singh", email: "vikram@solartech.in", organization: "SolarTech Energy", role: "proponent" },
  { id: "u6", name: "Neha Gupta", email: "neha@buildwell.in", organization: "BuildWell Construction", role: "proponent" },
];

export const mockApplications: Application[] = [
  {
    id: "EC-2024-001",
    projectName: "Mumbai Metro Line 4 Extension",
    projectType: "Infrastructure",
    applicant: "Rajesh Kumar",
    organization: "Green Infra Pvt Ltd",
    state: "Maharashtra",
    district: "Mumbai",
    status: "approved",
    submittedAt: "2024-01-15",
    updatedAt: "2024-03-10",
    documents: [
      { name: "EIA Report", type: "pdf", uploaded: true },
      { name: "Environmental Management Plan", type: "pdf", uploaded: true },
      { name: "Public Hearing Report", type: "pdf", uploaded: true },
    ],
    fee: 50000,
    paymentStatus: "paid",
  },
  {
    id: "EC-2024-002",
    projectName: "Rajasthan Solar Park Phase II",
    projectType: "Renewable Energy",
    applicant: "Vikram Singh",
    organization: "SolarTech Energy",
    state: "Rajasthan",
    district: "Jodhpur",
    status: "under_scrutiny",
    submittedAt: "2024-02-20",
    updatedAt: "2024-03-05",
    documents: [
      { name: "EIA Report", type: "pdf", uploaded: true },
      { name: "Land Use Certificate", type: "pdf", uploaded: true },
      { name: "Wildlife Impact Assessment", type: "pdf", uploaded: false },
    ],
    fee: 35000,
    paymentStatus: "paid",
  },
  {
    id: "EC-2024-003",
    projectName: "Chennai Industrial Corridor",
    projectType: "Industrial",
    applicant: "Neha Gupta",
    organization: "BuildWell Construction",
    state: "Tamil Nadu",
    district: "Chennai",
    status: "submitted",
    submittedAt: "2024-03-01",
    updatedAt: "2024-03-01",
    documents: [
      { name: "EIA Report", type: "pdf", uploaded: true },
      { name: "Pollution Control Board NOC", type: "pdf", uploaded: true },
    ],
    fee: 45000,
    paymentStatus: "pending",
  },
  {
    id: "EC-2024-004",
    projectName: "Kerala Highway Bypass",
    projectType: "Infrastructure",
    applicant: "Rajesh Kumar",
    organization: "Green Infra Pvt Ltd",
    state: "Kerala",
    district: "Kochi",
    status: "meeting_scheduled",
    submittedAt: "2024-01-28",
    updatedAt: "2024-02-28",
    documents: [
      { name: "EIA Report", type: "pdf", uploaded: true },
      { name: "Forest Clearance", type: "pdf", uploaded: true },
      { name: "Biodiversity Assessment", type: "pdf", uploaded: true },
    ],
    fee: 55000,
    paymentStatus: "paid",
  },
  {
    id: "EC-2024-005",
    projectName: "Gujarat Wind Farm",
    projectType: "Renewable Energy",
    applicant: "Vikram Singh",
    organization: "SolarTech Energy",
    state: "Gujarat",
    district: "Kutch",
    status: "draft",
    submittedAt: "",
    updatedAt: "2024-03-08",
    documents: [
      { name: "EIA Report", type: "pdf", uploaded: false },
    ],
    fee: 30000,
    paymentStatus: "pending",
  },
  {
    id: "EC-2024-006",
    projectName: "Bangalore IT Park Green Zone",
    projectType: "Commercial",
    applicant: "Neha Gupta",
    organization: "BuildWell Construction",
    state: "Karnataka",
    district: "Bangalore",
    status: "rejected",
    submittedAt: "2024-02-10",
    updatedAt: "2024-03-12",
    documents: [
      { name: "EIA Report", type: "pdf", uploaded: true },
    ],
    fee: 40000,
    paymentStatus: "paid",
  },
];

export const mockMeetings: Meeting[] = [
  {
    id: "m1",
    title: "EAC Meeting - Infrastructure Projects",
    applicationId: "EC-2024-004",
    projectName: "Kerala Highway Bypass",
    date: "2024-03-15",
    status: "scheduled",
    attendees: ["Dr. Priya Sharma", "Amit Patel", "Rajesh Kumar"],
  },
  {
    id: "m2",
    title: "EAC Meeting - Energy Projects Review",
    applicationId: "EC-2024-002",
    projectName: "Rajasthan Solar Park Phase II",
    date: "2024-03-20",
    status: "scheduled",
    attendees: ["Dr. Priya Sharma", "Amit Patel", "Vikram Singh"],
  },
  {
    id: "m3",
    title: "EAC Meeting - Metro Extension Final",
    applicationId: "EC-2024-001",
    projectName: "Mumbai Metro Line 4 Extension",
    date: "2024-02-28",
    status: "completed",
    attendees: ["Dr. Priya Sharma", "Amit Patel", "Rajesh Kumar"],
    gist: "The committee reviewed the EIA report and Environmental Management Plan. All mitigation measures were found satisfactory. The project is recommended for environmental clearance with conditions.",
  },
];

export const mockLogs: LogEntry[] = [
  { id: "l1", action: "Application Submitted", user: "Rajesh Kumar", role: "proponent", timestamp: "2024-03-01 10:30", details: "EC-2024-003 submitted for review" },
  { id: "l2", action: "Scrutiny Started", user: "Dr. Priya Sharma", role: "scrutiny", timestamp: "2024-03-02 14:15", details: "EC-2024-002 taken up for scrutiny" },
  { id: "l3", action: "Document Requested", user: "Dr. Priya Sharma", role: "scrutiny", timestamp: "2024-03-03 09:00", details: "Wildlife Impact Assessment requested for EC-2024-002" },
  { id: "l4", action: "Meeting Scheduled", user: "Amit Patel", role: "mom", timestamp: "2024-03-05 11:45", details: "EAC Meeting scheduled for EC-2024-004" },
  { id: "l5", action: "Application Approved", user: "Sunita Reddy", role: "admin", timestamp: "2024-03-10 16:00", details: "EC-2024-001 approved with conditions" },
  { id: "l6", action: "MoM Generated", user: "Amit Patel", role: "mom", timestamp: "2024-02-28 17:30", details: "Minutes of Meeting generated for EC-2024-001" },
  { id: "l7", action: "Payment Received", user: "System", role: "admin", timestamp: "2024-03-01 10:35", details: "₹45,000 received for EC-2024-003" },
  { id: "l8", action: "Application Rejected", user: "Sunita Reddy", role: "admin", timestamp: "2024-03-12 15:20", details: "EC-2024-006 rejected - insufficient EIA data" },
];

export const statusColors: Record<string, string> = {
  draft: "bg-muted text-muted-foreground",
  submitted: "bg-info/15 text-info",
  under_scrutiny: "bg-warning/15 text-warning",
  meeting_scheduled: "bg-cyan/15 text-cyan",
  approved: "bg-success/15 text-success",
  rejected: "bg-destructive/15 text-destructive",
  resubmit: "bg-warning/15 text-warning",
  pending: "bg-warning/15 text-warning",
  paid: "bg-success/15 text-success",
  scheduled: "bg-info/15 text-info",
  in_progress: "bg-warning/15 text-warning",
  completed: "bg-success/15 text-success",
};

export const statusLabels: Record<string, string> = {
  draft: "Draft",
  submitted: "Submitted",
  under_scrutiny: "Under Scrutiny",
  meeting_scheduled: "Meeting Scheduled",
  approved: "Approved",
  rejected: "Rejected",
  resubmit: "Resubmit Required",
  pending: "Pending",
  paid: "Paid",
  scheduled: "Scheduled",
  in_progress: "In Progress",
  completed: "Completed",
};
