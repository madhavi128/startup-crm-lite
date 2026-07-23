/**
 * List of realistic initial CRM leads to populate the database on first load.
 * Conforms to the TypeScript shape of the Lead object.
 * 
 * Shape of Lead:
 * {
 *   id: string,
 *   name: string,
 *   company: string,
 *   email: string,
 *   phone: string,
 *   status: 'New' | 'Contacted' | 'Meeting Scheduled' | 'Proposal Sent' | 'Won' | 'Lost',
 *   source: 'Website' | 'Referral' | 'LinkedIn' | 'Cold Call' | 'Email Campaign' | 'Other',
 *   createdAt: string (ISO date),
 *   dateAdded: string (ISO date, back-compatibility),
 *   value: string (Monetary deal value)
 * }
 */
export const sampleLeads = [
  {
    id: "lead-1",
    name: "Aarav Sharma",
    company: "Devika Tech Solutions",
    email: "aarav@devikatech.in",
    phone: "+91 98765 43210",
    status: "New",
    source: "Website",
    value: "1500",
    createdAt: "2026-06-20T10:30:00.000Z",
    dateAdded: "2026-06-20T10:30:00.000Z"
  },
  {
    id: "lead-2",
    name: "Priya Patel",
    company: "Gujarat Solars",
    email: "priya@gujaratsolars.co.in",
    phone: "+91 87654 32109",
    status: "New",
    source: "Referral",
    value: "3200",
    createdAt: "2026-06-19T08:15:00.000Z",
    dateAdded: "2026-06-19T08:15:00.000Z"
  },
  {
    id: "lead-3",
    name: "Rohan Gupta",
    company: "Noida Logistics Ltd",
    email: "rohan@noidalogistics.com",
    phone: "+91 76543 21098",
    status: "Contacted",
    source: "LinkedIn",
    value: "4500",
    createdAt: "2026-06-18T14:45:00.000Z",
    dateAdded: "2026-06-18T14:45:00.000Z"
  },
  {
    id: "lead-4",
    name: "Ananya Iyer",
    company: "Chennai Fintech Services",
    email: "ananya@chennaifintech.org",
    phone: "+91 65432 10987",
    status: "Won",
    source: "Email Campaign",
    value: "9800",
    createdAt: "2026-06-17T09:00:00.000Z",
    dateAdded: "2026-06-17T09:00:00.000Z"
  },
  {
    id: "lead-5",
    name: "Kabir Singh",
    company: "Punjab Agro Industries",
    email: "kabir@punjabagro.co.in",
    phone: "+91 54321 09876",
    status: "Lost",
    source: "Cold Call",
    value: "1200",
    createdAt: "2026-06-16T16:20:00.000Z",
    dateAdded: "2026-06-16T16:20:00.000Z"
  },
  {
    id: "lead-6",
    name: "Meera Nair",
    company: "Kerala Wellness Group",
    email: "meera@keralawellness.com",
    phone: "+91 43210 98765",
    status: "Meeting Scheduled",
    source: "Other",
    value: "6000",
    createdAt: "2026-06-15T11:05:00.000Z",
    dateAdded: "2026-06-15T11:05:00.000Z"
  }
];
