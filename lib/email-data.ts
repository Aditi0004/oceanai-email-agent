export type EmailCategory = "important" | "todo" | "newsletter" | "spam"

export interface Email {
  id: string
  subject: string
  sender: string
  senderEmail: string
  timestamp: string
  body: string
  category: EmailCategory
  actionItems: string[]
  read: boolean
}

export interface Draft {
  id: string
  emailId: string
  subject: string
  to: string
  body: string
  timestamp: string
}

export interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: string
}

export interface PromptConfig {
  categorization: string
  actionExtraction: string
  autoReply: string
}

export const mockEmails: Email[] = [
  {
    id: "1",
    subject: "Q4 Budget Review - Action Required",
    sender: "Sarah Chen",
    senderEmail: "sarah.chen@company.com",
    timestamp: "2024-01-15T09:30:00Z",
    body: `Hi Team,

Please review the attached Q4 budget proposal by Friday. We need your input on the marketing allocations and the projected ROI for the new product launch.

Key points to address:
1. Marketing spend increase of 15%
2. New hire budget for Q1
3. Technology infrastructure upgrades

Let me know if you have any questions.

Best,
Sarah`,
    category: "important",
    actionItems: ["Review Q4 budget proposal", "Provide input on marketing allocations", "Submit feedback by Friday"],
    read: false,
  },
  {
    id: "2",
    subject: "Team Meeting Tomorrow at 10 AM",
    sender: "Mike Johnson",
    senderEmail: "mike.johnson@company.com",
    timestamp: "2024-01-15T08:15:00Z",
    body: `Hey everyone,

Just a reminder about our team sync tomorrow at 10 AM in Conference Room B.

Agenda:
- Sprint retrospective
- Q1 planning discussion
- New project assignments

Please come prepared with your updates.

Thanks,
Mike`,
    category: "todo",
    actionItems: ["Attend team meeting at 10 AM", "Prepare sprint updates"],
    read: true,
  },
  {
    id: "3",
    subject: "Weekly Tech Digest - Top AI Trends",
    sender: "TechNews Weekly",
    senderEmail: "newsletter@technews.com",
    timestamp: "2024-01-14T14:00:00Z",
    body: `This Week in Tech

AI Corner
The latest developments in artificial intelligence are reshaping how we work. From advanced language models to autonomous agents, the pace of innovation continues to accelerate.

Product Updates
Major tech companies announced new features this week, including enhanced privacy controls and improved accessibility options.

Developer Tips
Check out our curated list of productivity tools for developers, featuring new IDE extensions and workflow automation.

Stay curious!
The TechNews Team`,
    category: "newsletter",
    actionItems: [],
    read: true,
  },
  {
    id: "4",
    subject: "URGENT: Complete Client Proposal",
    sender: "David Park",
    senderEmail: "david.park@company.com",
    timestamp: "2024-01-15T11:45:00Z",
    body: `Hi,

The Acme Corp proposal needs to be finalized today. They've moved up their decision timeline.

Critical items:
- Finalize pricing structure
- Add case studies section
- Update implementation timeline

Can you review the attached draft and send your edits by 3 PM?

Thanks,
David`,
    category: "important",
    actionItems: ["Review Acme Corp proposal", "Finalize pricing", "Add case studies", "Submit edits by 3 PM"],
    read: false,
  },
  {
    id: "5",
    subject: "Congratulations! You've won $1,000,000!",
    sender: "Prize Notification",
    senderEmail: "winner@definitely-not-spam.com",
    timestamp: "2024-01-14T03:22:00Z",
    body: `CONGRATULATIONS!!!

You have been selected as our lucky winner! Click the link below to claim your prize immediately.

This offer expires in 24 hours!`,
    category: "spam",
    actionItems: [],
    read: true,
  },
  {
    id: "6",
    subject: "Design Review: New Dashboard UI",
    sender: "Emma Wilson",
    senderEmail: "emma.wilson@company.com",
    timestamp: "2024-01-15T10:20:00Z",
    body: `Hi team,

I've uploaded the new dashboard mockups to Figma. Please take a look and leave your comments directly on the designs.

Focus areas:
- Navigation flow
- Data visualization components
- Mobile responsiveness
- Accessibility improvements

Looking forward to your feedback!

Emma`,
    category: "todo",
    actionItems: ["Review dashboard mockups in Figma", "Leave feedback on designs"],
    read: false,
  },
  {
    id: "7",
    subject: "Your Monthly SaaS Insights",
    sender: "SaaS Metrics",
    senderEmail: "insights@saasmetrics.io",
    timestamp: "2024-01-13T09:00:00Z",
    body: `Monthly SaaS Industry Report

Key Metrics This Month
- Average MRR growth: 8.5%
- Churn rate benchmark: 2.1%
- Customer acquisition cost trends

Spotlight: Customer Success Strategies
Learn how top SaaS companies are improving retention through proactive customer success programs.

Read the full report on our website.

Best,
SaaS Metrics Team`,
    category: "newsletter",
    actionItems: [],
    read: true,
  },
  {
    id: "8",
    subject: "Contract Renewal Discussion",
    sender: "Legal Team",
    senderEmail: "legal@company.com",
    timestamp: "2024-01-15T14:30:00Z",
    body: `Hi,

Our contract with CloudHost Inc. is up for renewal next month. We need to schedule a meeting to discuss:

1. Current service level agreements
2. Pricing negotiations
3. Additional services required
4. Contract term length

Please reply with your availability for next week.

Regards,
Legal Team`,
    category: "important",
    actionItems: ["Schedule contract renewal meeting", "Review current SLA", "Prepare negotiation points"],
    read: false,
  },
]

export const defaultPromptConfig: PromptConfig = {
  categorization: `Analyze the email and categorize it into one of the following categories:
- important: Urgent business matters, deadlines, or critical communications
- todo: Tasks that require action but aren't urgent
- newsletter: Marketing emails, digests, and informational content
- spam: Suspicious or unwanted emails

Consider the sender, subject, and content when making your decision.`,
  actionExtraction: `Extract any action items from the email content. Action items should be:
- Specific tasks that need to be completed
- Deadlines or time-sensitive items
- Requests for information or feedback
- Meeting invitations or scheduling requirements

Format as a list of clear, actionable items.`,
  autoReply: `Generate a professional email reply that:
- Acknowledges the key points from the original email
- Addresses any questions or requests
- Maintains a friendly but professional tone
- Includes appropriate next steps
- Ends with a courteous closing`,
}

export const aiResponses = [
  "I've analyzed your inbox and found 3 emails that require immediate attention. The Q4 Budget Review and Client Proposal have approaching deadlines.",
  "Based on your email patterns, I suggest prioritizing the Contract Renewal Discussion as it involves multiple stakeholders and legal considerations.",
  "I can help you draft responses to your pending emails. Would you like me to start with the most urgent ones?",
  "I've categorized 2 new emails as important, 2 as to-do items, and filtered out 1 spam message.",
  "Your action items for today include reviewing the dashboard mockups and completing the budget proposal feedback.",
  "I notice you have several unread emails. Would you like me to summarize the key points from each?",
  "The Acme Corp proposal deadline is today at 3 PM. I can help you prepare talking points if needed.",
  "I've detected potential scheduling conflicts. The team meeting tomorrow overlaps with your usual standup time.",
]
