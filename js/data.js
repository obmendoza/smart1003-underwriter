// Application state and loan data

// Mock data structure
const loanData = {
  loanNumber: "24-1107-00321",
  borrowers: "Maria & Daniel Santos",
  program: "NQM Flex 12-Month Bank Statement",
  status: "UW Review",
  metrics: {
    ltv: 78,
    dti: 41,
    dscr: 1.32,
    reserves: { current: 6, required: 9 }
  },
  checklist: {
    completeness: 92,
    incomeCoverage: { current: 3, total: 4 },
    reserves: { current: 6, total: 9 },
    docs: { current: 18, total: 24 },
    guidelines: { current: 41, total: 45 }
  },
  agents: {
    income: {
      status: "In Progress",
      findings: [
        "Self-employment income calculated: $8,400/mo (24-month average)",
        "DSCR rental income verified: $2,100/mo",
        "W-2 income for Daniel: $4,200/mo",
        "Pending: Final VOE for W-2 employment"
      ]
    },
    docs: {
      status: "Warning",
      findings: [
        "18 of 24 documents received and verified",
        "Missing: Chase Business statements (Oct-Dec 2024)",
        "Missing: Final paystub for Daniel (2024)",
        "Missing: Homeowners insurance renewal declaration"
      ]
    },
    guidelines: {
      status: "Pass with Exceptions",
      findings: [
        "LTV: 78% - PASS (max 80%)",
        "DTI: 41% - PASS (max 45% for this program)",
        "DSCR: 1.32x - PASS (min 1.15x)",
        "Reserves: 6 months - FAIL (requires 9 months)",
        "Compensating factors identified: Strong DSCR, Low LTV"
      ]
    }
  },
  activityLog: []
};

// Current view state
let currentTab = "snapshot";
let currentNav = "smart1003";
let currentRole = "underwriter";
let agentSimulationRunning = false;
