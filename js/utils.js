// Utility functions

function addActivityLog(title, description) {
  const timestamp = new Date().toLocaleString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    month: 'short',
    day: 'numeric'
  });

  loanData.activityLog.unshift({
    timestamp,
    title,
    description
  });
}

function addInitialActivityLogs() {
  addActivityLog('Income Agent', 'Completed initial income analysis - 3 of 4 sources verified');
  addActivityLog('Docs Agent', 'Document collection 75% complete - 6 items outstanding');
  addActivityLog('Guideline Agent', 'Initial eligibility check passed - 1 exception identified');
  addActivityLog('Predicted Conditions', 'Generated 12 standard conditions based on loan profile');
  addActivityLog('Loan Submitted', 'Application received from Sunrise Lending Group');
}

function getRandomTime() {
  const times = [
    '2 minutes ago',
    '15 minutes ago',
    '1 hour ago',
    '3 hours ago',
    'Today at 10:24 AM',
    'Today at 9:15 AM'
  ];
  return times[Math.floor(Math.random() * times.length)];
}

// Auto-simulate agent activity (optional - runs every 15 seconds)
function startAgentSimulation() {
  if (agentSimulationRunning) return;

  agentSimulationRunning = true;
  setInterval(() => {
    const activities = [
      { title: 'Income Agent', msg: 'Monitoring for updated income documentation' },
      { title: 'Docs Agent', msg: 'Scanning for new document uploads' },
      { title: 'Guideline Agent', msg: 'Checking for guideline updates' }
    ];

    const activity = activities[Math.floor(Math.random() * activities.length)];
    addActivityLog(activity.title, activity.msg);
  }, 15000);
}
