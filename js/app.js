    function initializeEventListeners() {
      // Navigation items
      document.querySelectorAll('.nav-item').forEach((item, index) => {
        item.addEventListener('click', (e) => {
          switchNavigation(index);
        });
      });

      // Role toggle buttons
      document.querySelectorAll('.role-toggle button').forEach(btn => {
        btn.addEventListener('click', (e) => {
          switchRole(e.target);
        });
      });
    }

    function switchNavigation(navIndex) {
      document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
      document.querySelectorAll('.nav-item')[navIndex].classList.add('active');
      
      const navNames = ['smart1003', 'eligibility', '1003sections', 'income', 'assets', 'docs', 'conditions', 'exceptions', 'activitylog'];
      currentNav = navNames[navIndex];
      currentTab = "snapshot"; // Reset tab when changing navigation
      
      renderMainContent();
      showNotification(`Navigated to: ${document.querySelectorAll('.nav-item')[navIndex].textContent.trim().split('\n')[0]}`);
    }

    function switchRole(btnElement) {
      document.querySelectorAll('.role-toggle button').forEach(b => b.classList.remove('active'));
      btnElement.classList.add('active');
      
      const role = btnElement.textContent.trim();
      currentRole = role.toLowerCase();
      showNotification(`Viewing as: ${role}`);
      
      renderMainContent();
    }

    function renderMainContent() {
      const mainElement = document.querySelector('.main');
      let content = '';
      
      // Render based on navigation selection
      if (currentNav === 'smart1003') {
        content = renderSmart1003Snapshot();
      } else if (currentNav === 'eligibility') {
        content = renderEligibilityPricing();
      } else if (currentNav === '1003sections') {
        content = render1003Sections();
      } else if (currentNav === 'income') {
        content = renderIncomeAnalysis();
      } else if (currentNav === 'assets') {
        content = renderAssetAnalysis();
      } else if (currentNav === 'docs') {
        content = renderDocsNeedsList();
      } else if (currentNav === 'conditions') {
        content = renderPredictedConditions();
      } else if (currentNav === 'exceptions') {
        content = renderExceptions();
      } else if (currentNav === 'activitylog') {
        content = renderActivityLog();
      }
      
      mainElement.innerHTML = content;
      
      // Re-attach event listeners for buttons and tabs
      attachButtonListeners();
      attachTabListeners();
    }

    function attachTabListeners() {
      document.querySelectorAll('.tab').forEach((tab, index) => {
        tab.addEventListener('click', (e) => {
          const tabNames = ['snapshot', 'income', 'docs', 'guideline', 'timeline'];
          currentTab = tabNames[index];
          renderMainContent();
        });
      });
    }

    function attachButtonListeners() {
      document.querySelectorAll('.btn-small, .rail-actions button, button').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          handleButtonClick(e.target);
        });
      });
    }

    function handleButtonClick(btn) {
      const action = btn.textContent.trim();
      
      if (action === 'View 1003 Map') show1003Map();
      else if (action === 'Open Income Agent') showAgentDetails('income');
      else if (action === 'Open Asset Agent') showAgentDetails('asset');
      else if (action === 'Open Needs List') showNeedsList();
      else if (action === 'View Exceptions') showExceptions();
      else if (action === 'Accept AI Needs List') acceptNeedsList();
      else if (action === 'Re-run Predicted Conditions') rerunConditions();
      else if (action === 'Generate UW Summary') generateSummary();
      else if (action === 'Refresh Agent Analysis') simulateAgentUpdate('income');
      else if (action === 'Run Income Agent') runIncomeAgent();
      else if (action === 'Calculate DTI') calculateDTI();
      else if (action === 'Verify Assets') verifyAssets();
      else if (action === 'Email Needs List to Broker') { closeModal(); showNotification('Needs list emailed'); }
      else if (action === 'Mark Items as Received') { closeModal(); showNotification('Items marked as received'); }
      else if (action === 'Request Exception Approval') requestException();
      else if (action === 'Add as Condition') addCondition();
      else if (action === 'Export to PDF') exportSummary();
      else if (action === 'Close') closeModal();
    }

    function renderSmart1003Snapshot() {
      // Tabs header
      const tabsHeader = `
        <div class="tabs">
          <div class="tab ${currentTab === 'snapshot' ? 'active' : ''}">Smart1003 Snapshot</div>
          <div class="tab ${currentTab === 'income' ? 'active' : ''}">Income</div>
          <div class="tab ${currentTab === 'docs' ? 'active' : ''}">Docs & Conditions</div>
          <div class="tab ${currentTab === 'guideline' ? 'active' : ''}">Guideline Fit</div>
          <div class="tab ${currentTab === 'timeline' ? 'active' : ''}">Timeline</div>
        </div>
      `;

      // Render content based on selected tab
      let tabContent = '';
      
      if (currentTab === 'snapshot') {
        tabContent = renderSnapshotTab();
      } else if (currentTab === 'income') {
        tabContent = renderIncomeTab();
      } else if (currentTab === 'docs') {
        tabContent = renderDocsTab();
      } else if (currentTab === 'guideline') {
        tabContent = renderGuidelineTab();
      } else if (currentTab === 'timeline') {
        tabContent = renderTimelineTab();
      }

      return tabsHeader + tabContent;
    }

    function renderSnapshotTab() {
      return `
        <div class="card-row">
          <div class="card">
            <div class="card-header">
              <span>Agent Checklist – Pre-Underwrite</span>
            </div>
            <div class="checklist-item">
              <span>1003 completeness</span>
              <span>
                <span class="status-pill status-ok">92% ✓</span>
                <button class="btn-small">View 1003 Map</button>
              </span>
            </div>
            <div class="checklist-item">
              <span>Income coverage</span>
              <span>
                <span class="status-pill status-warn">3 / 4 sources</span>
                <button class="btn-small">Open Income Agent</button>
              </span>
            </div>
            <div class="checklist-item">
              <span>Assets & reserves</span>
              <span>
                <span class="status-pill status-warn">6 / 9 months</span>
                <button class="btn-small">Open Asset Agent</button>
              </span>
            </div>
            <div class="checklist-item">
              <span>Docs & needs list</span>
              <span>
                <span class="status-pill status-warn">18 / 24 docs</span>
                <button class="btn-small">Open Needs List</button>
              </span>
            </div>
            <div class="checklist-item">
              <span>Guideline fit & overlays</span>
              <span>
                <span class="status-pill status-ok">41 / 45 rules</span>
                <button class="btn-small">View Exceptions</button>
              </span>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <span>Key Metrics – Smart1003</span>
            </div>
            <div class="kpi-grid">
              <div class="kpi-card">
                <div class="kpi-label">LTV</div>
                <div class="kpi-value">78%</div>
                <div class="kpi-label">Max allowed: 80%</div>
              </div>
              <div class="kpi-card">
                <div class="kpi-label">DTI</div>
                <div class="kpi-value">41%</div>
                <div class="kpi-label">Overlay review if > 43%</div>
              </div>
              <div class="kpi-card">
                <div class="kpi-label">DSCR</div>
                <div class="kpi-value">1.32x</div>
                <div class="kpi-label">Min required: 1.15x</div>
              </div>
              <div class="kpi-card">
                <div class="kpi-label">Reserves</div>
                <div class="kpi-value">6 / 9 mo</div>
                <div class="kpi-label">Shortfall: 3 months</div>
              </div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <span>Origination Timeline – Agentic Flow</span>
          </div>
          <div class="timeline">
            <div class="timeline-step">
              <div class="timeline-dot"></div>
              <span>Scenario created (AE)</span>
            </div>
            <div class="timeline-step">
              <div class="timeline-dot"></div>
              <span>Eligibility & Quick Quote (Agent)</span>
            </div>
            <div class="timeline-step">
              <div class="timeline-dot"></div>
              <span>Needs List generated</span>
            </div>
            <div class="timeline-step">
              <div class="timeline-dot"></div>
              <span>Docs uploaded (Processor)</span>
            </div>
            <div class="timeline-step">
              <div class="timeline-dot"></div>
              <span>Predictive Conditions (Agent)</span>
            </div>
            <div class="timeline-step">
              <div class="timeline-dot pending"></div>
              <span>Smart1003 UW Review</span>
            </div>
          </div>
        </div>
      `;
    }

    function renderIncomeTab() {
      return `
        <div class="card">
          <div class="card-header">
            <span>Income Verification Summary</span>
            <span class="status-pill status-warn">3 of 4 Verified</span>
          </div>
          <div style="font-size: 13px;">
            <table style="width: 100%; border-collapse: collapse; margin-top: 12px;">
              <tr style="background: #f9fafb;">
                <th style="padding: 12px; text-align: left;">Source</th>
                <th style="padding: 12px; text-align: left;">Borrower</th>
                <th style="padding: 12px; text-align: right;">Monthly Amount</th>
                <th style="padding: 12px; text-align: center;">Status</th>
              </tr>
              <tr>
                <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">Self-Employment (Bank Statements)</td>
                <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">Maria Santos</td>
                <td style="padding: 12px; text-align: right; border-bottom: 1px solid #e5e7eb; font-weight: 700;">$8,400</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Verified</span></td>
              </tr>
              <tr>
                <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">W-2 Employment</td>
                <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">Daniel Santos</td>
                <td style="padding: 12px; text-align: right; border-bottom: 1px solid #e5e7eb; font-weight: 700;">$4,200</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-warn">Pending VOE</span></td>
              </tr>
              <tr>
                <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">Rental Income (DSCR)</td>
                <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">Subject Property</td>
                <td style="padding: 12px; text-align: right; border-bottom: 1px solid #e5e7eb; font-weight: 700;">$2,100</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Verified</span></td>
              </tr>
              <tr style="font-weight: 700; background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%);">
                <td style="padding: 12px;" colspan="2">Total Qualifying Income</td>
                <td style="padding: 12px; text-align: right; font-size: 18px; color: #667eea;">$14,700</td>
                <td style="padding: 12px;"></td>
              </tr>
            </table>
          </div>
        </div>

        <div class="card-row" style="margin-top: 20px;">
          <div class="card">
            <div class="card-header">
              <span>Self-Employment Analysis</span>
            </div>
            <div style="font-size: 13px;">
              <div style="margin-bottom: 16px;">
                <strong>Santos Marketing Consulting LLC</strong><br>
                <span style="color: #64748b;">Analysis Period: Dec 2023 - Nov 2024</span>
              </div>
              <div class="kpi-grid">
                <div class="kpi-card">
                  <div class="kpi-label">Total Deposits</div>
                  <div class="kpi-value" style="font-size: 20px;">$124.8K</div>
                </div>
                <div class="kpi-card">
                  <div class="kpi-label">Avg Monthly</div>
                  <div class="kpi-value" style="font-size: 20px;">$10,400</div>
                </div>
                <div class="kpi-card">
                  <div class="kpi-label">Expenses (20%)</div>
                  <div class="kpi-value" style="font-size: 20px;">-$2,000</div>
                </div>
                <div class="kpi-card" style="background: linear-gradient(135deg, #dcfce7 0%, #a7f3d0 100%);">
                  <div class="kpi-label">Qualifying Income</div>
                  <div class="kpi-value" style="font-size: 20px; color: #059669;">$8,400</div>
                </div>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <span>DTI Calculation</span>
            </div>
            <div style="font-size: 13px; line-height: 1.8;">
              <div style="margin-bottom: 16px;">
                <strong>Monthly Income:</strong><br>
                <div style="margin-left: 16px; margin-top: 8px;">
                  Self-Employment: $8,400<br>
                  W-2 Income: $4,200<br>
                  Rental (DSCR): $2,100<br>
                  <strong>Total: $14,700</strong>
                </div>
              </div>
              <div style="margin-bottom: 16px;">
                <strong>Monthly Obligations:</strong><br>
                <div style="margin-left: 16px; margin-top: 8px;">
                  Proposed PITIA: $4,857<br>
                  Auto Loan: $520<br>
                  Credit Cards: $640<br>
                  <strong>Total: $6,017</strong>
                </div>
              </div>
              <div style="padding: 20px; background: linear-gradient(135deg, #dcfce7 0%, #a7f3d0 100%); border-radius: 12px; text-align: center;">
                <div style="font-size: 32px; font-weight: 800; color: #059669; margin-bottom: 8px;">41%</div>
                <div style="font-size: 12px; font-weight: 600; color: #065f46;">DTI RATIO - WITHIN LIMITS</div>
              </div>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top: 20px;">
          <div class="card-header">
            <span>DSCR Analysis - Investment Property</span>
          </div>
          <div style="font-size: 13px;">
            <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 20px; margin-top: 16px;">
              <div>
                <div style="font-weight: 700; margin-bottom: 12px; color: #667eea;">Monthly Rental Income</div>
                <div style="margin-left: 12px;">
                  Market Rent: $2,800<br>
                  Vacancy (5%): -$140<br>
                  <strong>Net: $2,660</strong>
                </div>
              </div>
              <div>
                <div style="font-weight: 700; margin-bottom: 12px; color: #667eea;">Monthly PITIA</div>
                <div style="margin-left: 12px;">
                  P&I: $2,550<br>
                  Taxes: $404<br>
                  Insurance: $104<br>
                  <strong>Total: $3,058</strong>
                </div>
              </div>
              <div style="background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%); padding: 20px; border-radius: 12px; text-align: center;">
                <div style="font-size: 36px; font-weight: 800; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">1.32x</div>
                <div style="font-size: 11px; font-weight: 700; color: #667eea; text-transform: uppercase; letter-spacing: 1px;">DSCR</div>
                <div style="font-size: 10px; color: #64748b; margin-top: 4px;">Min: 1.15x</div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function renderDocsTab() {
      return `
        <div class="card">
          <div class="card-header">
            <span>Document Collection Progress</span>
          </div>
          <div style="font-size: 14px;">
            <div style="display: flex; gap: 20px; margin: 16px 0;">
              <div style="flex: 1; text-align: center;">
                <div style="font-size: 48px; font-weight: 800; background: linear-gradient(135deg, #10b981 0%, #059669 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">18</div>
                <div style="font-size: 12px; font-weight: 600; color: #64748b; text-transform: uppercase;">Received</div>
              </div>
              <div style="flex: 1; text-align: center;">
                <div style="font-size: 48px; font-weight: 800; background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">6</div>
                <div style="font-size: 12px; font-weight: 600; color: #64748b; text-transform: uppercase;">Pending</div>
              </div>
              <div style="flex: 1; text-align: center;">
                <div style="font-size: 48px; font-weight: 800; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">75%</div>
                <div style="font-size: 12px; font-weight: 600; color: #64748b; text-transform: uppercase;">Complete</div>
              </div>
            </div>
            <div class="progress-bar" style="height: 12px; margin-top: 20px;">
              <div class="progress-fill" style="width: 75%"></div>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top: 20px;">
          <div class="card-header">
            <span>Outstanding Documents (6 items)</span>
          </div>
          <div style="font-size: 13px;">
            <div class="agent-log-item" style="border-left-color: #dc2626; background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);">
              <div class="agent-log-time">HIGH PRIORITY - DUE IN 3 DAYS</div>
              <strong>Chase Business Bank Statements</strong><br>
              Required: Oct, Nov, Dec 2024 (3 months)<br>
              Purpose: Reserve calculation - missing 3 months<br>
              <button class="btn-small" style="margin-top: 8px;">Request from Broker</button>
            </div>
            <div class="agent-log-item" style="border-left-color: #dc2626; background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);">
              <div class="agent-log-time">HIGH PRIORITY - DUE IN 5 DAYS</div>
              <strong>Homeowners Insurance Declaration</strong><br>
              Required: Policy renewal or new binder<br>
              Reason: Current policy expires 03/15/2025<br>
              <button class="btn-small" style="margin-top: 8px;">Follow Up</button>
            </div>
            <div class="agent-log-item" style="border-left-color: #f59e0b; background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);">
              <div class="agent-log-time">MEDIUM PRIORITY - DUE IN 7 DAYS</div>
              <strong>Letter of Explanation - Large Deposit</strong><br>
              Amount: $16,400 on 02/12/2025<br>
              Reason: AUS flagged for manual review<br>
              <button class="btn-small" style="margin-top: 8px;">Send LOE Template</button>
            </div>
            <div class="agent-log-item" style="border-left-color: #f59e0b; background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);">
              <div class="agent-log-time">MEDIUM PRIORITY - DUE IN 10 DAYS</div>
              <strong>Final Paystub - Daniel Santos</strong><br>
              Required: Most recent paystub (2024)<br>
              Reason: VOE verification
            </div>
          </div>
        </div>

        <div class="card" style="margin-top: 20px;">
          <div class="card-header">
            <span>Predicted Conditions (12 Total)</span>
          </div>
          <div style="font-size: 13px;">
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 12px;">
              <div class="kpi-card" style="background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);">
                <div class="kpi-label" style="color: #991b1b;">Prior to Docs</div>
                <div class="kpi-value" style="color: #dc2626;">3</div>
              </div>
              <div class="kpi-card" style="background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);">
                <div class="kpi-label" style="color: #92400e;">Prior to Close</div>
                <div class="kpi-value" style="color: #f59e0b;">9</div>
              </div>
              <div class="kpi-card" style="background: linear-gradient(135deg, #dcfce7 0%, #a7f3d0 100%);">
                <div class="kpi-label" style="color: #065f46;">Cleared</div>
                <div class="kpi-value" style="color: #059669;">0</div>
              </div>
            </div>
            <div style="margin-top: 20px;">
              <button class="btn-small" style="width: 100%;">View All Predicted Conditions</button>
            </div>
          </div>
        </div>
      `;
    }

    function renderGuidelineTab() {
      return `
        <div class="card">
          <div class="card-header">
            <span>Guideline Compliance Matrix</span>
            <span class="status-pill status-ok">41 of 45 Rules Pass</span>
          </div>
          <div style="font-size: 13px;">
            <table style="width: 100%; border-collapse: collapse; margin-top: 12px;">
              <tr style="background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);">
                <th style="padding: 12px; text-align: left;">Guideline</th>
                <th style="padding: 12px; text-align: center;">Requirement</th>
                <th style="padding: 12px; text-align: center;">Actual</th>
                <th style="padding: 12px; text-align: center;">Variance</th>
                <th style="padding: 12px; text-align: center;">Status</th>
              </tr>
              <tr>
                <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; font-weight: 600;">Max LTV</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb;">≤ 80%</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb; font-weight: 700;">78%</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb; color: #059669;">-2%</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Pass</span></td>
              </tr>
              <tr>
                <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; font-weight: 600;">Max DTI</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb;">≤ 45%</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb; font-weight: 700;">41%</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb; color: #059669;">-4%</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Pass</span></td>
              </tr>
              <tr>
                <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; font-weight: 600;">Min DSCR</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb;">≥ 1.15x</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb; font-weight: 700;">1.32x</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb; color: #059669;">+0.17x</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Pass</span></td>
              </tr>
              <tr>
                <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; font-weight: 600;">Min Credit Score</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb;">≥ 680</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb; font-weight: 700;">742</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb; color: #059669;">+62</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Pass</span></td>
              </tr>
              <tr style="background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);">
                <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; font-weight: 600;">Min Reserves</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb;">≥ 9 months</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb; font-weight: 700;">6 months</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb; color: #dc2626;">-3 months</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-fail">Exception</span></td>
              </tr>
              <tr>
                <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; font-weight: 600;">Min Seasoning</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb;">≥ 12 months</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb; font-weight: 700;">12 months</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb; color: #059669;">±0</td>
                <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Pass</span></td>
              </tr>
            </table>
          </div>
        </div>

        <div class="card-row" style="margin-top: 20px;">
          <div class="card">
            <div class="card-header">
              <span>Exception Analysis</span>
            </div>
            <div style="font-size: 13px; line-height: 1.8;">
              <div style="padding: 16px; background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%); border-radius: 12px; margin-bottom: 16px; border-left: 4px solid #dc2626;">
                <strong style="color: #991b1b;">⚠️ Reserve Shortfall Exception Required</strong><br>
                <div style="margin-top: 8px; color: #7f1d1d;">
                  Gap: 3 months ($14,571)
                </div>
              </div>
              <div style="margin-bottom: 12px;">
                <strong>Compensating Factors:</strong>
                <ul style="margin: 8px 0; padding-left: 20px;">
                  <li>Strong DSCR (1.32x) exceeds minimum by 15%</li>
                  <li>Conservative LTV (78%) provides 2% cushion</li>
                  <li>Excellent credit profile (742 score)</li>
                  <li>Stable business income (+12% YoY growth)</li>
                  <li>Additional 401(k) assets available ($45.2K)</li>
                </ul>
              </div>
              <button class="btn-small" style="width: 100%; margin-top: 12px;">Request Exception Approval</button>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <span>Program Overlays</span>
            </div>
            <div style="font-size: 13px;">
              <div class="agent-log-item" style="background: linear-gradient(135deg, #dcfce7 0%, #a7f3d0 100%);">
                <strong>✓ Investment Property Requirements</strong><br>
                <div style="margin-top: 8px; font-size: 12px;">
                  • Max 10 financed properties (current: 1)<br>
                  • No foreclosures past 7 years<br>
                  • No bankruptcies past 4 years<br>
                  • Property insurance at closing
                </div>
              </div>
              <div class="agent-log-item" style="background: linear-gradient(135deg, #dcfce7 0%, #a7f3d0 100%);">
                <strong>✓ Bank Statement Program</strong><br>
                <div style="margin-top: 8px; font-size: 12px;">
                  • 12 consecutive months verified<br>
                  • 20% expense factor applied<br>
                  • Consistent deposit pattern confirmed
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top: 20px;">
          <div class="card-header">
            <span>Risk Assessment</span>
          </div>
          <div style="font-size: 13px;">
            <div style="text-align: center; padding: 24px;">
              <div style="display: inline-block; padding: 16px 32px; background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); border-radius: 16px; border: 2px solid #f59e0b;">
                <div style="font-size: 14px; font-weight: 600; color: #92400e; margin-bottom: 8px;">OVERALL RISK RATING</div>
                <div style="font-size: 36px; font-weight: 800; color: #d97706;">MODERATE</div>
              </div>
            </div>
            <div style="margin-top: 20px; display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
              <div>
                <strong style="color: #dc2626;">Risk Factors:</strong>
                <ul style="margin: 8px 0; padding-left: 20px; font-size: 12px;">
                  <li>Reserve shortfall (mitigated)</li>
                  <li>Self-employment income</li>
                </ul>
              </div>
              <div>
                <strong style="color: #059669;">Strengths:</strong>
                <ul style="margin: 8px 0; padding-left: 20px; font-size: 12px;">
                  <li>Strong property cash flow</li>
                  <li>Conservative leverage</li>
                  <li>Excellent credit profile</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function renderTimelineTab() {
      return `
        <div class="card">
          <div class="card-header">
            <span>Loan Origination Timeline</span>
          </div>
          <div style="padding: 20px 0;">
            ${[
              { step: 'Scenario Created', user: 'AE - Jennifer Rodriguez', date: 'Feb 20, 2025 1:15 PM', status: 'complete', time: '5 sec' },
              { step: 'Eligibility Check', user: 'Eligibility Agent', date: 'Feb 20, 2025 1:15 PM', status: 'complete', time: '8 sec' },
              { step: 'Quick Quote Generated', user: 'Pricing Agent', date: 'Feb 20, 2025 1:16 PM', status: 'complete', time: '12 sec' },
              { step: 'Needs List Created', user: 'Docs Agent', date: 'Feb 20, 2025 2:30 PM', status: 'complete', time: '28 sec' },
              { step: 'Documents Uploaded', user: 'Processor - Mike Chen', date: 'Feb 20-22, 2025', status: 'complete', time: '2 days' },
              { step: 'Income Verified', user: 'Income Agent', date: 'Feb 22, 2025 3:30 PM', status: 'complete', time: '45 sec' },
              { step: 'Asset Analysis', user: 'Asset Agent', date: 'Feb 22, 2025 3:45 PM', status: 'complete', time: '32 sec' },
              { step: 'DSCR Calculation', user: 'DSCR Agent', date: 'Feb 22, 2025 2:50 PM', status: 'complete', time: '18 sec' },
              { step: 'Guideline Check', user: 'Guideline Agent', date: 'Feb 22, 2025 3:45 PM', status: 'complete', time: '22 sec' },
              { step: 'Predicted Conditions', user: 'PTC Agent', date: 'Feb 22, 2025 4:00 PM', status: 'complete', time: '35 sec' },
              { step: 'Smart1003 UW Review', user: 'Underwriter - Sarah Johnson', date: 'In Progress', status: 'active', time: 'TBD' },
              { step: 'Exception Approval', user: 'Credit Risk', date: 'Pending', status: 'pending', time: 'Est. 1 day' },
              { step: 'Conditional Approval', user: 'System', date: 'Pending', status: 'pending', time: 'Est. 2 days' },
              { step: 'Conditions Cleared', user: 'Processor', date: 'Pending', status: 'pending', time: 'Est. 5-7 days' },
              { step: 'Final Approval', user: 'Senior Underwriter', date: 'Pending', status: 'pending', time: 'Est. 8-10 days' },
              { step: 'Clear to Close', user: 'System', date: 'Pending', status: 'pending', time: 'Est. 12-15 days' }
            ].map((item, index) => `
              <div style="display: flex; align-items: center; padding: 16px; border-left: 4px solid ${item.status === 'complete' ? '#10b981' : item.status === 'active' ? '#f59e0b' : '#cbd5e1'}; background: ${item.status === 'complete' ? 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)' : item.status === 'active' ? 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)' : '#f8fafc'}; margin-bottom: 12px; border-radius: 12px; transition: all 0.3s ease;" onmouseover="this.style.transform='translateX(8px)'" onmouseout="this.style.transform='translateX(0)'">
                <div style="width: 48px; height: 48px; border-radius: 50%; background: ${item.status === 'complete' ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : item.status === 'active' ? 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' : 'linear-gradient(135deg, #94a3b8 0%, #64748b 100%)'}; display: flex; align-items: center; justify-content: center; color: white; font-weight: 700; font-size: 18px; margin-right: 20px; box-shadow: 0 4px 12px ${item.status === 'complete' ? 'rgba(16, 185, 129, 0.3)' : item.status === 'active' ? 'rgba(245, 158, 11, 0.3)' : 'rgba(148, 163, 184, 0.3)'};">${index + 1}</div>
                <div style="flex: 1;">
                  <div style="font-weight: 700; font-size: 14px; margin-bottom: 4px;">${item.step}</div>
                  <div style="font-size: 12px; color: #64748b;">${item.user} • ${item.date}</div>
                </div>
                <div style="text-align: right;">
                  <div style="font-size: 11px; font-weight: 600; color: #64748b; margin-bottom: 4px;">PROCESSING TIME</div>
                  <div style="font-size: 14px; font-weight: 700; color: #667eea;">${item.time}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="card" style="margin-top: 20px;">
          <div class="card-header">
            <span>Processing Time Comparison</span>
          </div>
          <div style="padding: 24px; text-align: center;">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 32px;">
              <div>
                <div style="font-size: 14px; font-weight: 600; color: #64748b; margin-bottom: 12px;">TRADITIONAL PROCESS</div>
                <div style="font-size: 56px; font-weight: 800; color: #dc2626; margin-bottom: 8px;">45 min</div>
                <div style="font-size: 12px; color: #64748b;">Manual review & data entry</div>
              </div>
              <div>
                <div style="font-size: 14px; font-weight: 600; color: #64748b; margin-bottom: 12px;">AGENTIC AI PROCESS</div>
                <div style="font-size: 56px; font-weight: 800; background: linear-gradient(135deg, #10b981 0%, #059669 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 8px;">4:12</div>
                <div style="font-size: 12px; color: #64748b;">Automated agent workflow</div>
              </div>
            </div>
            <div style="margin-top: 32px; padding: 20px; background: linear-gradient(135deg, #dcfce7 0%, #a7f3d0 100%); border-radius: 16px;">
              <div style="font-size: 14px; font-weight: 600; color: #065f46; margin-bottom: 8px;">TIME SAVED</div>
              <div style="font-size: 48px; font-weight: 800; color: #059669;">90%</div>
              <div style="font-size: 12px; color: #065f46; margin-top: 8px;">Processing time reduced from 45 minutes to 4 minutes 12 seconds</div>
            </div>
          </div>
        </div>
      `;
    }

    function renderEligibilityPricing() {
      return `
        <h2 style="margin: 0 0 16px 0;">Eligibility & Pricing</h2>
        
        <div class="card">
          <div class="card-header">
            <span>Program Eligibility Matrix</span>
          </div>
          <div style="font-size: 13px;">
            <div style="margin-bottom: 16px; padding: 12px; background: #dcfce7; border-radius: 6px;">
              <strong>✓ ELIGIBLE:</strong> NQM Flex 12-Month Bank Statement Program
            </div>
            
            <table style="width: 100%; border-collapse: collapse; font-size: 12px;">
              <tr style="background: #f9fafb;">
                <th style="padding: 8px; text-align: left; border-bottom: 2px solid #e5e7eb;">Criteria</th>
                <th style="padding: 8px; text-align: left; border-bottom: 2px solid #e5e7eb;">Required</th>
                <th style="padding: 8px; text-align: left; border-bottom: 2px solid #e5e7eb;">Actual</th>
                <th style="padding: 8px; text-align: left; border-bottom: 2px solid #e5e7eb;">Status</th>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Property Type</td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Non-Owner Occ</td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Investment</td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Pass</span></td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Max LTV</td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">≤ 80%</td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">78%</td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Pass</span></td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Min DSCR</td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">≥ 1.15x</td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">1.32x</td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Pass</span></td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Min Credit Score</td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">≥ 680</td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">742</td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Pass</span></td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Bank Statements</td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">12 months</td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">12 months</td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Pass</span></td>
              </tr>
            </table>
          </div>
        </div>

        <div class="card-row" style="margin-top: 12px;">
          <div class="card">
            <div class="card-header">
              <span>Pricing Summary</span>
            </div>
            <div style="font-size: 13px; line-height: 1.6;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <strong>Base Rate:</strong>
                <span>7.250%</span>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <strong>LTV Adjustment:</strong>
                <span>+0.125%</span>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <strong>DSCR Adjustment:</strong>
                <span>-0.250%</span>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 12px; padding-top: 8px; border-top: 2px solid #e5e7eb;">
                <strong>Final Rate:</strong>
                <strong style="color: #059669; font-size: 16px;">7.125%</strong>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <strong>Origination Fee:</strong>
                <span>1.00%</span>
              </div>
              <div style="display: flex; justify-content: space-between;">
                <strong>Est. Monthly Payment:</strong>
                <span>$4,247</span>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <span>Alternative Programs</span>
            </div>
            <div style="font-size: 12px;">
              <div style="padding: 8px; background: #f9fafb; border-radius: 6px; margin-bottom: 6px;">
                <strong>DSCR Standard</strong><br>
                Rate: 7.375% | Monthly: $4,312<br>
                <span style="color: #6b7280; font-size: 11px;">Higher rate, no income verification</span>
              </div>
              <div style="padding: 8px; background: #f9fafb; border-radius: 6px;">
                <strong>Full Doc Investment</strong><br>
                Rate: 6.875% | Monthly: $4,089<br>
                <span style="color: #6b7280; font-size: 11px;">Requires tax returns & W-2s</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function render1003Sections() {
      return `
        <h2 style="margin: 0 0 16px 0;">URLA 1003 Application Sections</h2>
        
        <div class="card">
          <div class="card-header">
            <span>Section 1a - Borrower Information</span>
            <span class="status-pill status-ok">100% Complete</span>
          </div>
          <div style="font-size: 12px;">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 8px;">
              <div>
                <strong>Primary Borrower:</strong> Maria Santos<br>
                SSN: ***-**-4521<br>
                DOB: 03/15/1982<br>
                Citizenship: US Citizen<br>
                Marital Status: Married
              </div>
              <div>
                <strong>Co-Borrower:</strong> Daniel Santos<br>
                SSN: ***-**-8934<br>
                DOB: 07/22/1980<br>
                Citizenship: US Citizen<br>
                Marital Status: Married
              </div>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top: 12px;">
          <div class="card-header">
            <span>Section 2 - Financial Information</span>
            <span class="status-pill status-ok">95% Complete</span>
          </div>
          <div style="font-size: 12px;">
            <table style="width: 100%; border-collapse: collapse; margin-top: 8px;">
              <tr style="background: #f9fafb;">
                <th style="padding: 6px; text-align: left;">Item</th>
                <th style="padding: 6px; text-align: right;">Amount</th>
              </tr>
              <tr>
                <td style="padding: 6px; border-bottom: 1px solid #e5e7eb;">Purchase Price</td>
                <td style="padding: 6px; text-align: right; border-bottom: 1px solid #e5e7eb;">$485,000</td>
              </tr>
              <tr>
                <td style="padding: 6px; border-bottom: 1px solid #e5e7eb;">Down Payment (22%)</td>
                <td style="padding: 6px; text-align: right; border-bottom: 1px solid #e5e7eb;">$106,700</td>
              </tr>
              <tr>
                <td style="padding: 6px; border-bottom: 1px solid #e5e7eb;">Loan Amount</td>
                <td style="padding: 6px; text-align: right; border-bottom: 1px solid #e5e7eb;">$378,300</td>
              </tr>
              <tr>
                <td style="padding: 6px; border-bottom: 1px solid #e5e7eb;">Est. Closing Costs</td>
                <td style="padding: 6px; text-align: right; border-bottom: 1px solid #e5e7eb;">$12,450</td>
              </tr>
            </table>
          </div>
        </div>

        <div class="card" style="margin-top: 12px;">
          <div class="card-header">
            <span>Section 3 - Employment & Income</span>
            <span class="status-pill status-warn">88% Complete</span>
          </div>
          <div style="font-size: 12px; margin-top: 8px;">
            <div style="padding: 8px; background: #fef9c3; border-radius: 6px; margin-bottom: 8px;">
              ⚠ Missing: Daniel's employer phone number
            </div>
            <div style="margin-top: 8px;">
              <strong>Maria Santos - Self-Employed</strong><br>
              Business: Santos Marketing Consulting LLC<br>
              Income: $8,400/month (12-mo bank statement avg)<br>
              Years in business: 3 years
            </div>
            <div style="margin-top: 12px;">
              <strong>Daniel Santos - W-2 Employee</strong><br>
              Employer: TechCorp Solutions<br>
              Position: Senior Developer<br>
              Income: $4,200/month<br>
              Years employed: 2.5 years
            </div>
          </div>
        </div>

        <div class="card" style="margin-top: 12px;">
          <div class="card-header">
            <span>Section 4 - Property Information</span>
            <span class="status-pill status-ok">100% Complete</span>
          </div>
          <div style="font-size: 12px; margin-top: 8px;">
            <strong>Property Address:</strong><br>
            1247 Maple Street<br>
            Austin, TX 78701<br><br>
            <strong>Property Type:</strong> Single Family<br>
            <strong>Occupancy:</strong> Investment Property<br>
            <strong>Expected Rental Income:</strong> $2,800/month
          </div>
        </div>
      `;
    }

    function renderIncomeAnalysis() {
      return `
        <h2 style="margin: 0 0 16px 0;">Income Analysis</h2>
        
        <div class="card">
          <div class="card-header">
            <span>Income Source Summary</span>
            <span class="status-pill status-warn">3 of 4 Verified</span>
          </div>
          <div style="font-size: 13px;">
            <table style="width: 100%; border-collapse: collapse; margin-top: 8px;">
              <tr style="background: #f9fafb;">
                <th style="padding: 8px; text-align: left;">Source</th>
                <th style="padding: 8px; text-align: left;">Borrower</th>
                <th style="padding: 8px; text-align: right;">Monthly Amount</th>
                <th style="padding: 8px; text-align: center;">Status</th>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Self-Employment</td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Maria Santos</td>
                <td style="padding: 8px; text-align: right; border-bottom: 1px solid #e5e7eb;">$8,400</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Verified</span></td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">W-2 Employment</td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Daniel Santos</td>
                <td style="padding: 8px; text-align: right; border-bottom: 1px solid #e5e7eb;">$4,200</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-warn">Pending VOE</span></td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Rental Income (DSCR)</td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Subject Property</td>
                <td style="padding: 8px; text-align: right; border-bottom: 1px solid #e5e7eb;">$2,100</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Verified</span></td>
              </tr>
              <tr style="font-weight: 600; background: #f9fafb;">
                <td style="padding: 8px;" colspan="2">Total Qualifying Income</td>
                <td style="padding: 8px; text-align: right;">$14,700</td>
                <td style="padding: 8px;"></td>
              </tr>
            </table>
          </div>
        </div>

        <div class="card-row" style="margin-top: 12px;">
          <div class="card">
            <div class="card-header">
              <span>Self-Employment Analysis (12-Month Bank Statements)</span>
            </div>
            <div style="font-size: 12px;">
              <div style="margin-bottom: 12px;">
                <strong>Santos Marketing Consulting LLC</strong><br>
                Analysis Period: Dec 2023 - Nov 2024
              </div>
              <table style="width: 100%; border-collapse: collapse; font-size: 11px;">
                <tr style="background: #f9fafb;">
                  <th style="padding: 6px; text-align: left;">Metric</th>
                  <th style="padding: 6px; text-align: right;">Amount</th>
                </tr>
                <tr>
                  <td style="padding: 6px; border-bottom: 1px solid #e5e7eb;">Total Deposits (12 mo)</td>
                  <td style="padding: 6px; text-align: right; border-bottom: 1px solid #e5e7eb;">$124,800</td>
                </tr>
                <tr>
                  <td style="padding: 6px; border-bottom: 1px solid #e5e7eb;">Avg Monthly Deposits</td>
                  <td style="padding: 6px; text-align: right; border-bottom: 1px solid #e5e7eb;">$10,400</td>
                </tr>
                <tr>
                  <td style="padding: 6px; border-bottom: 1px solid #e5e7eb;">Business Expenses (20%)</td>
                  <td style="padding: 6px; text-align: right; border-bottom: 1px solid #e5e7eb;">-$2,000</td>
                </tr>
                <tr style="font-weight: 600; background: #dcfce7;">
                  <td style="padding: 6px;">Qualifying Income</td>
                  <td style="padding: 6px; text-align: right;">$8,400/mo</td>
                </tr>
              </table>
              <div style="margin-top: 12px;">
                <button class="btn-small" style="width: 100%;">Run Income Agent</button>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <span>DTI Calculation</span>
            </div>
            <div style="font-size: 12px;">
              <div style="margin-bottom: 8px;"><strong>Monthly Income:</strong></div>
              <div style="margin-left: 12px; margin-bottom: 8px;">
                Self-Employment: $8,400<br>
                W-2 Income: $4,200<br>
                Rental (DSCR): $2,100<br>
                <strong>Total: $14,700</strong>
              </div>
              <div style="margin-bottom: 8px;"><strong>Monthly Obligations:</strong></div>
              <div style="margin-left: 12px; margin-bottom: 8px;">
                Proposed Mortgage: $4,247<br>
                Property Taxes: $485<br>
                HOI: $125<br>
                HOA: $0<br>
                Auto Loan: $520<br>
                Credit Cards: $640<br>
                <strong>Total: $6,017</strong>
              </div>
              <div style="padding: 10px; background: #dcfce7; border-radius: 6px; text-align: center;">
                <strong>DTI Ratio: 41%</strong><br>
                <span style="font-size: 11px;">Within acceptable range (≤45%)</span>
              </div>
              <div style="margin-top: 12px;">
                <button class="btn-small" style="width: 100%;">Calculate DTI</button>
              </div>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top: 12px;">
          <div class="card-header">
            <span>DSCR Analysis - Investment Property</span>
          </div>
          <div style="font-size: 13px;">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 8px;">
              <div>
                <strong>Monthly Rental Income:</strong><br>
                <div style="margin-left: 12px; margin-top: 4px;">
                  Market Rent: $2,800<br>
                  Vacancy Factor (5%): -$140<br>
                  <strong>Net Rental Income: $2,660</strong>
                </div>
              </div>
              <div>
                <strong>Monthly PITIA:</strong><br>
                <div style="margin-left: 12px; margin-top: 4px;">
                  Principal & Interest: $2,550<br>
                  Taxes: $404<br>
                  Insurance: $104<br>
                  <strong>Total PITIA: $3,058</strong>
                </div>
              </div>
            </div>
            <div style="margin-top: 16px; padding: 12px; background: #dcfce7; border-radius: 6px; text-align: center;">
              <strong style="font-size: 16px;">DSCR: 1.32x</strong><br>
              <span style="font-size: 11px;">Exceeds minimum requirement of 1.15x</span>
            </div>
          </div>
        </div>
      `;
    }

    function renderAssetAnalysis() {
      return `
        <h2 style="margin: 0 0 16px 0;">Asset Analysis & Reserves</h2>
        
        <div class="card">
          <div class="card-header">
            <span>Reserve Requirement Summary</span>
            <span class="status-pill status-warn">6 of 9 Months</span>
          </div>
          <div style="font-size: 13px;">
            <div style="padding: 12px; background: #fef9c3; border-radius: 6px; margin-bottom: 12px;">
              <strong>⚠ Shortfall: 3 months reserves</strong><br>
              <span style="font-size: 12px;">Required: 9 months | Current: 6 months</span>
            </div>
            <div style="margin-bottom: 8px;">
              <strong>Monthly PITIA:</strong> $4,857<br>
              <strong>Required Reserves (9 months):</strong> $43,713<br>
              <strong>Available Reserves:</strong> $29,142<br>
              <strong>Gap:</strong> $14,571
            </div>
          </div>
        </div>

        <div class="card" style="margin-top: 12px;">
          <div class="card-header">
            <span>Asset Documentation</span>
          </div>
          <div style="font-size: 12px;">
            <table style="width: 100%; border-collapse: collapse; margin-top: 8px;">
              <tr style="background: #f9fafb;">
                <th style="padding: 8px; text-align: left;">Account</th>
                <th style="padding: 8px; text-align: left;">Institution</th>
                <th style="padding: 8px; text-align: right;">Balance</th>
                <th style="padding: 8px; text-align: center;">Status</th>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Checking - Personal</td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Chase Bank</td>
                <td style="padding: 8px; text-align: right; border-bottom: 1px solid #e5e7eb;">$12,450</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Verified</span></td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Savings - Joint</td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Chase Bank</td>
                <td style="padding: 8px; text-align: right; border-bottom: 1px solid #e5e7eb;">$8,920</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Verified</span></td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Business Checking</td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Chase Business</td>
                <td style="padding: 8px; text-align: right; border-bottom: 1px solid #e5e7eb;">$7,772</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-warn">Partial</span></td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">401(k)</td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Fidelity</td>
                <td style="padding: 8px; text-align: right; border-bottom: 1px solid #e5e7eb;">$45,200</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Verified</span></td>
              </tr>
              <tr style="font-weight: 600; background: #f9fafb;">
                <td style="padding: 8px;" colspan="2">Total Liquid Assets</td>
                <td style="padding: 8px; text-align: right;">$29,142</td>
                <td style="padding: 8px;"></td>
              </tr>
              <tr style="font-size: 11px; color: #6b7280;">
                <td style="padding: 6px;" colspan="4">Note: 401(k) counted at 70% ($31,640 × 0.70 = $22,148)</td>
              </tr>
            </table>
          </div>
        </div>

        <div class="card-row" style="margin-top: 12px;">
          <div class="card">
            <div class="card-header">
              <span>Outstanding Documentation</span>
            </div>
            <div style="font-size: 12px;">
              <div class="agent-log-item" style="border-left-color: #eab308;">
                <strong>Chase Business Bank Statements</strong><br>
                Missing: Oct-Dec 2024 (3 months)<br>
                Impact: Cannot verify full business account balance
              </div>
              <div class="agent-log-item" style="border-left-color: #10b981;">
                <strong>401(k) Statement</strong><br>
                Status: Received and verified<br>
                Balance as of: Nov 30, 2024
              </div>
              <div style="margin-top: 12px;">
                <button class="btn-small" style="width: 100%;">Verify Assets</button>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <span>Large Deposit Analysis</span>
            </div>
            <div style="font-size: 12px;">
              <div style="padding: 8px; background: #fef9c3; border-radius: 6px; margin-bottom: 8px;">
                <strong>⚠ Flagged Deposit</strong>
              </div>
              <div style="margin-bottom: 8px;">
                <strong>Date:</strong> February 12, 2025<br>
                <strong>Amount:</strong> $16,400<br>
                <strong>Account:</strong> Chase Personal Checking<br>
                <strong>Description:</strong> "Wire transfer"
              </div>
              <div style="margin-top: 12px;">
                <strong>Required:</strong> Letter of Explanation<br>
                <strong>Status:</strong> <span class="status-pill status-fail">Not Received</span>
              </div>
              <div style="margin-top: 12px; padding: 8px; background: #f0fdf4; border-radius: 6px; font-size: 11px;">
                <strong>Agent Note:</strong> Deposit exceeds 25% of monthly income. LOE required per AUS guidelines.
              </div>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top: 12px;">
          <div class="card-header">
            <span>Down Payment Source</span>
          </div>
          <div style="font-size: 13px;">
            <table style="width: 100%; border-collapse: collapse; margin-top: 8px;">
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Required Down Payment (22%)</td>
                <td style="padding: 8px; text-align: right; border-bottom: 1px solid #e5e7eb;">$106,700</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">From Checking Accounts</td>
                <td style="padding: 8px; text-align: right; border-bottom: 1px solid #e5e7eb;">$20,000</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">From Savings</td>
                <td style="padding: 8px; text-align: right; border-bottom: 1px solid #e5e7eb;">$8,920</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">From Business Account</td>
                <td style="padding: 8px; text-align: right; border-bottom: 1px solid #e5e7eb;">$7,772</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">From Large Deposit (pending LOE)</td>
                <td style="padding: 8px; text-align: right; border-bottom: 1px solid #e5e7eb;">$16,400</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Closing Costs</td>
                <td style="padding: 8px; text-align: right; border-bottom: 1px solid #e5e7eb;">$12,450</td>
              </tr>
              <tr style="font-weight: 600; background: #dcfce7;">
                <td style="padding: 8px;">Total Funds Needed</td>
                <td style="padding: 8px; text-align: right;">$119,150</td>
              </tr>
              <tr style="font-weight: 600; background: #dcfce7;">
                <td style="padding: 8px;">Available Funds</td>
                <td style="padding: 8px; text-align: right;">$53,092</td>
              </tr>
              <tr style="font-weight: 600; background: #dcfce7;">
                <td style="padding: 8px;">Verified + Pending (with LOE)</td>
                <td style="padding: 8px; text-align: right;">$69,492</td>
              </tr>
            </table>
            <div style="margin-top: 12px; padding: 10px; background: #f0fdf4; border-radius: 6px; font-size: 11px;">
              <strong>Agent Analysis:</strong> Down payment source adequately documented. Borrowers have additional 401(k) funds available if needed for reserves.
            </div>
          </div>
        </div>
      `;
    }

    function renderDocsNeedsList() {
      return `
        <h2 style="margin: 0 0 16px 0;">Documents & Needs List</h2>
        
        <div class="card">
          <div class="card-header">
            <span>Document Collection Status</span>
            <span class="status-pill status-warn">18 of 24 Items</span>
          </div>
          <div style="font-size: 13px;">
            <div style="display: flex; gap: 16px; margin-top: 8px;">
              <div style="flex: 1;">
                <div class="kpi-card">
                  <div class="kpi-label">Received</div>
                  <div class="kpi-value" style="color: #059669;">18</div>
                </div>
              </div>
              <div style="flex: 1;">
                <div class="kpi-card">
                  <div class="kpi-label">Pending</div>
                  <div class="kpi-value" style="color: #dc2626;">6</div>
                </div>
              </div>
              <div style="flex: 1;">
                <div class="kpi-card">
                  <div class="kpi-label">Completion</div>
                  <div class="kpi-value">75%</div>
                </div>
              </div>
            </div>
            <div style="margin-top: 12px;">
              <div class="progress-bar" style="height: 8px;">
                <div class="progress-fill" style="width: 75%"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top: 12px;">
          <div class="card-header">
            <span>High Priority Items (3)</span>
          </div>
          <div style="font-size: 12px;">
            <div class="agent-log-item" style="border-left-color: #dc2626; background: #fee2e2;">
              <div class="agent-log-time">Due: 3 days</div>
              <strong>Chase Business Bank Statements</strong><br>
              Required: Oct, Nov, Dec 2024<br>
              Reason: Reserve verification - missing 3 months<br>
              Assigned to: Processor<br>
              <button class="btn-small" style="margin-top: 6px;">Request from Broker</button>
            </div>
            <div class="agent-log-item" style="border-left-color: #dc2626; background: #fee2e2;">
              <div class="agent-log-time">Due: 5 days</div>
              <strong>Homeowners Insurance Declaration</strong><br>
              Required: Policy renewal or new binder<br>
              Reason: Current policy expires 03/15/2025<br>
              Assigned to: Processor<br>
              <button class="btn-small" style="margin-top: 6px;">Follow Up</button>
            </div>
            <div class="agent-log-item" style="border-left-color: #eab308; background: #fef9c3;">
              <div class="agent-log-time">Due: 7 days</div>
              <strong>Letter of Explanation - Large Deposit</strong><br>
              Required: Explain $16,400 deposit on 02/12/2025<br>
              Reason: AUS flagged for manual review<br>
              Assigned to: Borrower (Maria Santos)<br>
              <button class="btn-small" style="margin-top: 6px;">Send Template</button>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top: 12px;">
          <div class="card-header">
            <span>Standard Items (3)</span>
          </div>
          <div style="font-size: 12px;">
            <div class="agent-log-item">
              <div class="agent-log-time">Due: 10 days</div>
              <strong>Final Paystub - Daniel Santos</strong><br>
              Required: Most recent paystub (2024)<br>
              Reason: VOE verification<br>
              Status: <span class="status-pill status-warn">Pending</span>
            </div>
            <div class="agent-log-item">
              <div class="agent-log-time">Due: 14 days</div>
              <strong>Purchase Agreement - Fully Executed</strong><br>
              Required: All pages signed by all parties<br>
              Reason: Missing seller signatures<br>
              Status: <span class="status-pill status-warn">Pending</span>
            </div>
            <div class="agent-log-item">
              <div class="agent-log-time">Due: 14 days</div>
              <strong>Appraisal Ordered</strong><br>
              Property: 1247 Maple Street, Austin TX<br>
              Vendor: ABC Appraisal Services<br>
              Status: <span class="status-pill status-ok">Scheduled 02/28</span>
            </div>
          </div>
        </div>

        <div class="card-row" style="margin-top: 12px;">
          <div class="card">
            <div class="card-header">
              <span>Received Documents (18)</span>
            </div>
            <div style="font-size: 11px; max-height: 300px; overflow-y: auto;">
              ${[
                '1003 Loan Application - Signed',
                'Credit Authorization - Both Borrowers',
                'Credit Report - Tri-Merge',
                'Bank Statements - Chase Personal (12 months)',
                'Bank Statements - Chase Savings (12 months)',
                'Bank Statements - Chase Business (9 months)',
                'Purchase Agreement - Signed',
                'Drivers License - Maria Santos',
                'Drivers License - Daniel Santos',
                'Business License - Santos Marketing LLC',
                'Tax Returns 2022-2023 - Maria',
                'Tax Returns 2022-2023 - Daniel',
                'W-2 2023 - Daniel Santos',
                'Paystubs (3 months) - Daniel Santos',
                'HOA Documents - Subject Property',
                'Title Commitment',
                '401(k) Statement - Fidelity',
                'Insurance Quote - Homeowners'
              ].map(doc => `
                <div style="padding: 4px 0; border-bottom: 1px dashed #e5e7eb;">
                  ✓ ${doc}
                </div>
              `).join('')}
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <span>Agent Activity</span>
            </div>
            <div style="font-size: 11px;">
              <div class="agent-log-item">
                <div class="agent-log-time">2 hours ago</div>
                <strong>Docs Agent:</strong> Verified Chase personal bank statements (12 months complete)
              </div>
              <div class="agent-log-item">
                <div class="agent-log-time">4 hours ago</div>
                <strong>Docs Agent:</strong> Flagged missing Chase Business statements (Oct-Dec 2024)
              </div>
              <div class="agent-log-item">
                <div class="agent-log-time">Yesterday</div>
                <strong>Docs Agent:</strong> Verified 401(k) statement meets reserve requirements
              </div>
              <div class="agent-log-item pending">
                <div class="agent-log-time">Yesterday</div>
                <strong>Docs Agent:</strong> Large deposit identified - LOE required
              </div>
              <div style="margin-top: 12px;">
                <button class="btn-small" style="width: 100%;">View Full Activity Log</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function renderPredictedConditions() {
      return `
        <h2 style="margin: 0 0 24px 0;">Predicted Conditions (PTCs)</h2>
        
        <div class="card">
          <div class="card-header">
            <span>Condition Summary</span>
          </div>
          <div style="font-size: 14px;">
            <div style="display: flex; gap: 16px; margin-top: 12px;">
              <div style="flex: 1;">
                <div class="kpi-card">
                  <div class="kpi-label">Total PTCs</div>
                  <div class="kpi-value">12</div>
                </div>
              </div>
              <div style="flex: 1;">
                <div class="kpi-card">
                  <div class="kpi-label">Prior to Docs</div>
                  <div class="kpi-value" style="color: #dc2626;">3</div>
                </div>
              </div>
              <div style="flex: 1;">
                <div class="kpi-card">
                  <div class="kpi-label">Prior to Close</div>
                  <div class="kpi-value" style="color: #f59e0b;">9</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top: 20px;">
          <div class="card-header">
            <span>Prior to Document (PTD) - Must Clear Before Approval</span>
          </div>
          <div style="font-size: 13px;">
            <div class="agent-log-item" style="border-left-color: #dc2626; background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);">
              <strong>PTC-001: Verification of Employment (VOE)</strong><br>
              Borrower: Daniel Santos<br>
              Employer: TechCorp Solutions<br>
              Required: Verbal VOE or final paystub with YTD<br>
              <span style="font-size: 11px; color: #64748b;">Agent Confidence: 95% - Standard PTD condition</span>
            </div>
            <div class="agent-log-item" style="border-left-color: #dc2626; background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);">
              <strong>PTC-002: Letter of Explanation - Large Deposit</strong><br>
              Borrower: Maria Santos<br>
              Amount: $16,400 on 02/12/2025<br>
              Required: Written LOE with source documentation<br>
              <span style="font-size: 11px; color: #64748b;">Agent Confidence: 98% - AUS-triggered condition</span>
            </div>
            <div class="agent-log-item" style="border-left-color: #dc2626; background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);">
              <strong>PTC-003: Reserve Documentation</strong><br>
              Required: Chase Business statements Oct-Dec 2024<br>
              Purpose: Complete 9-month reserve verification<br>
              <span style="font-size: 11px; color: #64748b;">Agent Confidence: 92% - Documentation gap identified</span>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top: 20px;">
          <div class="card-header">
            <span>Prior to Closing (PTC) - Must Clear Before Funding</span>
          </div>
          <div style="font-size: 13px; max-height: 500px; overflow-y: auto;">
            <div class="agent-log-item">
              <strong>PTC-004: Homeowners Insurance</strong><br>
              Required: Paid-in-full receipt and declaration page<br>
              Coverage: Minimum $485,000 replacement cost<br>
              Lender: Named as loss payee<br>
              <span style="font-size: 11px; color: #64748b;">Agent Confidence: 100% - Standard PTC</span>
            </div>
            <div class="agent-log-item">
              <strong>PTC-005: Clear Title</strong><br>
              Required: Title commitment with no exceptions<br>
              Required: Updated title search 10 days prior to closing<br>
              <span style="font-size: 11px; color: #64748b;">Agent Confidence: 100% - Standard PTC</span>
            </div>
            <div class="agent-log-item">
              <strong>PTC-006: Final Walkthrough Inspection</strong><br>
              Required: Certification that property is in same condition<br>
              Timing: Within 48 hours of closing<br>
              <span style="font-size: 11px; color: #64748b;">Agent Confidence: 100% - Standard PTC</span>
            </div>
            <div class="agent-log-item">
              <strong>PTC-007: Signed Closing Disclosure</strong><br>
              Required: All pages signed by all borrowers<br>
              Timing: Must be signed 3 business days before closing<br>
              <span style="font-size: 11px; color: #64748b;">Agent Confidence: 100% - TRID requirement</span>
            </div>
            <div class="agent-log-item">
              <strong>PTC-008: Appraisal Review</strong><br>
              Required: Appraisal value ≥ $485,000<br>
              Required: No health/safety issues identified<br>
              Status: Appraisal scheduled for 02/28/2025<br>
              <span style="font-size: 11px; color: #64748b;">Agent Confidence: 85% - Predictive based on comps</span>
            </div>
            <div class="agent-log-item">
              <strong>PTC-009: Wire Instructions</strong><br>
              Required: Verified wire transfer instructions<br>
              Required: Confirmation call per fraud prevention<br>
              <span style="font-size: 11px; color: #64748b;">Agent Confidence: 100% - Standard PTC</span>
            </div>
            <div class="agent-log-item">
              <strong>PTC-010: Down Payment Verification</strong><br>
              Required: Updated bank statements showing funds available<br>
              Timing: Within 5 days of closing<br>
              <span style="font-size: 11px; color: #64748b;">Agent Confidence: 100% - Standard PTC</span>
            </div>
            <div class="agent-log-item">
              <strong>PTC-011: Business Name Clarification</strong><br>
              Required: Confirm business DBA matches bank statements<br>
              Issue: "Santos Marketing" vs "Santos Marketing Consulting LLC"<br>
              <span style="font-size: 11px; color: #64748b;">Agent Confidence: 78% - Minor discrepancy noted</span>
            </div>
            <div class="agent-log-item">
              <strong>PTC-012: HOA Dues Current</strong><br>
              Required: Letter from HOA confirming dues paid current<br>
              Required: No outstanding violations or assessments<br>
              <span style="font-size: 11px; color: #64748b;">Agent Confidence: 100% - Standard PTC</span>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top: 20px;">
          <div class="card-header">
            <span>Agent Analysis & Methodology</span>
          </div>
          <div style="font-size: 13px; line-height: 1.8;">
            <p style="margin: 12px 0;"><strong>Predicted Conditions Generation:</strong></p>
            <p style="margin: 12px 0;">The Predicted Conditions Agent analyzed the loan file using:</p>
            <ul style="margin: 12px 0; padding-left: 24px;">
              <li>Program guidelines (NQM Flex 12-Month Bank Statement)</li>
              <li>AUS findings and recommendations</li>
              <li>Document gaps identified by Docs Agent</li>
              <li>Income and asset verification status</li>
              <li>Standard regulatory requirements (TRID, QM)</li>
            </ul>
            <p style="margin: 12px 0;"><strong>Confidence Levels Explained:</strong></p>
            <ul style="margin: 12px 0; padding-left: 24px;">
              <li><strong>95-100%:</strong> Standard conditions for this loan type - virtually certain</li>
              <li><strong>85-94%:</strong> High probability based on current file status</li>
              <li><strong>70-84%:</strong> Moderate probability - may change upon further review</li>
            </ul>
            <div style="margin-top: 20px; padding: 16px; background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%); border-radius: 12px; border-left: 4px solid #10b981;">
              <strong>🤖 AI Insight:</strong> Based on similar loan profiles, average time to clear PTDs is 5-7 business days. Recommend prioritizing PTC-001, PTC-002, and PTC-003 for fastest path to conditional approval.
            </div>
            <div style="margin-top: 16px; display: flex; gap: 12px;">
              <button class="btn-small" style="flex: 1;">Re-run Predicted Conditions</button>
              <button class="btn-small" style="flex: 1;">Export PTC List</button>
              <button class="btn-small" style="flex: 1;">Email to Processor</button>
            </div>
          </div>
        </div>
      `;
    }

    function renderExceptions() {
      return `
        <h2 style="margin: 0 0 16px 0;">Exceptions & Overrides</h2>
        
        <div class="card">
          <div class="card-header">
            <span>Active Exceptions</span>
            <span class="status-pill status-warn">1 Exception Required</span>
          </div>
          <div style="font-size: 13px;">
            <div class="agent-log-item" style="border-left-color: #dc2626; background: #fee2e2;">
              <strong>Reserve Shortfall Exception</strong><br>
              <div style="margin-top: 6px;">
                <strong>Guideline Requirement:</strong> 9 months PITIA reserves<br>
                <strong>Current Reserves:</strong> 6 months ($29,142)<br>
                <strong>Shortfall:</strong> 3 months ($14,571)
              </div>
              <div style="margin-top: 8px; padding: 8px; background: white; border-radius: 4px;">
                <strong>Compensating Factors:</strong>
                <ul style="margin: 4px 0; padding-left: 20px;">
                  <li>DSCR of 1.32x exceeds minimum by 15%</li>
                  <li>Conservative LTV of 78% (2% below maximum)</li>
                  <li>Excellent credit score: 742</li>
                  <li>Strong business income trend (+12% YoY)</li>
                  <li>Additional 401(k) assets available ($45,200)</li>
                </ul>
              </div>
              <div style="margin-top: 12px;">
                <button class="btn-small" style="margin-right: 6px;">Request Exception Approval</button>
                <button class="btn-small">Add 3-Month Reserve Condition</button>
              </div>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top: 12px;">
          <div class="card-header">
            <span>Guideline Compliance Matrix</span>
          </div>
          <div style="font-size: 12px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr style="background: #f9fafb;">
                <th style="padding: 8px; text-align: left;">Guideline</th>
                <th style="padding: 8px; text-align: center;">Requirement</th>
                <th style="padding: 8px; text-align: center;">Actual</th>
                <th style="padding: 8px; text-align: center;">Status</th>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Max LTV</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">≤ 80%</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">78%</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Pass</span></td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Max DTI</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">≤ 45%</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">41%</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Pass</span></td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Min DSCR</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">≥ 1.15x</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">1.32x</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Pass</span></td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Min Credit Score</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">≥ 680</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">742</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Pass</span></td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Reserves (months)</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">≥ 9</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">6</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-fail">Fail</span></td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Seasoning (months)</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">≥ 12</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">12</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Pass</span></td>
              </tr>
            </table>
          </div>
        </div>

        <div class="card-row" style="margin-top: 12px;">
          <div class="card">
            <div class="card-header">
              <span>Overlay Requirements</span>
            </div>
            <div style="font-size: 12px;">
              <div class="agent-log-item" style="background: #f0fdf4;">
                <strong>Investment Property Requirements</strong><br>
                ✓ Max 10 financed properties (current: 1)<br>
                ✓ No foreclosures in past 7 years<br>
                ✓ No bankruptcies in past 4 years<br>
                ✓ Property insurance required at closing
              </div>
              <div class="agent-log-item" style="background: #f0fdf4;">
                <strong>Bank Statement Program Overlays</strong><br>
                ✓ 12 consecutive months required<br>
                ✓ Business/personal accounts acceptable<br>
                ✓ 20% expense factor applied<br>
                ✓ Consistent deposit pattern verified
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <span>Risk Assessment</span>
            </div>
            <div style="font-size: 12px;">
              <div style="margin-bottom: 8px;">
                <strong>Overall Risk Rating:</strong>
                <span style="background: #fef9c3; padding: 4px 8px; border-radius: 4px; margin-left: 8px;">MODERATE</span>
              </div>
              <div style="line-height: 1.6;">
                <strong>Risk Factors:</strong>
                <ul style="margin: 4px 0; padding-left: 20px;">
                  <li>Reserve shortfall (mitigated by compensating factors)</li>
                  <li>Self-employment income (12-month bank statements verified)</li>
                </ul>
                <strong>Strengths:</strong>
                <ul style="margin: 4px 0; padding-left: 20px;">
                  <li>Strong property cash flow (DSCR 1.32x)</li>
                  <li>Conservative leverage (LTV 78%)</li>
                  <li>Excellent credit profile</li>
                  <li>Stable income trend</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function renderActivityLog() {
      return `
        <h2 style="margin: 0 0 16px 0;">Agent Activity Log</h2>
        
        <div class="card">
          <div class="card-header">
            <span>Recent Agent Activity</span>
            <button class="btn-small">Filter by Agent</button>
          </div>
          <div style="font-size: 12px; max-height: 600px; overflow-y: auto;">
            ${loanData.activityLog.map(log => `
              <div class="agent-log-item">
                <div class="agent-log-time">${log.timestamp}</div>
                <strong>${log.title}</strong><br>
                ${log.description}
              </div>
            `).join('')}
            
            <div class="agent-log-item">
              <div class="agent-log-time">Feb 20, 2025 3:45 PM</div>
              <strong>Guideline Agent</strong><br>
              Completed eligibility check - 41 of 45 rules passed - 1 exception identified
            </div>
            <div class="agent-log-item">
              <div class="agent-log-time">Feb 20, 2025 3:30 PM</div>
              <strong>Income Agent</strong><br>
              Self-employment income calculated using 12-month bank statement method: $8,400/mo
            </div>
            <div class="agent-log-item">
              <div class="agent-log-time">Feb 20, 2025 3:15 PM</div>
              <strong>Asset Agent</strong><br>
              Reserve calculation completed - 6 months verified, 3 months shortfall identified
            </div>
            <div class="agent-log-item">
              <div class="agent-log-time">Feb 20, 2025 2:50 PM</div>
              <strong>DSCR Agent</strong><br>
              Property cash flow analysis complete - DSCR: 1.32x (exceeds 1.15x minimum)
            </div>
            <div class="agent-log-item">
              <div class="agent-log-time">Feb 20, 2025 2:30 PM</div>
              <strong>Docs Agent</strong><br>
              Document scan initiated - 24 items in needs list generated
            </div>
            <div class="agent-log-item">
              <div class="agent-log-time">Feb 20, 2025 2:00 PM</div>
              <strong>Eligibility Agent</strong><br>
              Program selection confirmed: NQM Flex 12-Month Bank Statement
            </div>
            <div class="agent-log-item">
              <div class="agent-log-time">Feb 20, 2025 1:45 PM</div>
              <strong>1003 Parser Agent</strong><br>
              Application parsed - 92% completeness - minor gaps identified in Section 3
            </div>
            <div class="agent-log-item">
              <div class="agent-log-time">Feb 20, 2025 1:30 PM</div>
              <strong>Intake Agent</strong><br>
              New loan application received from Sunrise Lending Group
            </div>
            <div class="agent-log-item">
              <div class="agent-log-time">Feb 20, 2025 1:15 PM</div>
              <strong>System</strong><br>
              Loan file created: 24-1107-00321 - Borrowers: Maria & Daniel Santos
            </div>
          </div>
        </div>

        <div class="card" style="margin-top: 12px;">
          <div class="card-header">
            <span>Agent Performance Metrics</span>
          </div>
          <div style="font-size: 12px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr style="background: #f9fafb;">
                <th style="padding: 8px; text-align: left;">Agent</th>
                <th style="padding: 8px; text-align: center;">Tasks Completed</th>
                <th style="padding: 8px; text-align: center;">Avg Time</th>
                <th style="padding: 8px; text-align: center;">Status</th>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">1003 Parser Agent</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">1</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">12s</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Complete</span></td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Eligibility Agent</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">1</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">8s</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Complete</span></td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Income Agent</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">3</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">45s</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-warn">In Progress</span></td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Asset Agent</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">2</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">32s</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Complete</span></td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">DSCR Agent</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">1</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">18s</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Complete</span></td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Docs Agent</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">4</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">28s</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-warn">In Progress</span></td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Guideline Agent</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">1</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">22s</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Complete</span></td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">Predicted Conditions Agent</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">1</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;">35s</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb;"><span class="status-pill status-ok">Complete</span></td>
              </tr>
            </table>
            <div style="margin-top: 12px; padding: 10px; background: #f0fdf4; border-radius: 6px; text-align: center;">
              <strong>Total Processing Time: 4 minutes 12 seconds</strong><br>
              <span style="font-size: 11px;">Traditional processing: ~45 minutes | Time saved: 90%</span>
            </div>
          </div>
        </div>
      `;
    }

    function handleActionButton(btn) {
      const action = btn.textContent.trim();
      
      switch(action) {
        case 'View 1003 Map':
          show1003Map();
          break;
        case 'Open Income Agent':
          showAgentDetails('income');
          break;
        case 'Open Asset Agent':
          showAgentDetails('asset');
          break;
        case 'Open Needs List':
          showNeedsList();
          break;
        case 'View Exceptions':
          showExceptions();
          break;
      }
    }

    function handleRailAction(btn) {
      const action = btn.textContent.trim();
      
      switch(action) {
        case 'Accept AI Needs List':
          acceptNeedsList();
          break;
        case 'Re-run Predicted Conditions':
          rerunConditions();
          break;
        case 'Generate UW Summary':
          generateSummary();
          break;
      }
    }

    function show1003Map() {
      const content = `
        <div style="font-size: 13px;">
          <h3 style="margin: 0 0 12px 0;">URLA 1003 Completeness Analysis</h3>
          <div style="margin-bottom: 10px;">
            <strong>Overall Completion: 92%</strong>
            <div class="progress-bar">
              <div class="progress-fill" style="width: 92%"></div>
            </div>
          </div>
          
          <div style="margin-top: 16px;">
            <div style="margin-bottom: 8px;">
              <strong>Section 1a - Borrower Information:</strong> 100% ✓
            </div>
            <div style="margin-bottom: 8px;">
              <strong>Section 2 - Financial Information:</strong> 95% ✓
            </div>
            <div style="margin-bottom: 8px;">
              <strong>Section 3 - Employment/Income:</strong> 88% ⚠
              <div style="margin-left: 20px; font-size: 12px; color: #6b7280;">
                Missing: Daniel's current employer phone
              </div>
            </div>
            <div style="margin-bottom: 8px;">
              <strong>Section 4 - Property Information:</strong> 100% ✓
            </div>
            <div style="margin-bottom: 8px;">
              <strong>Section 5 - Declarations:</strong> 100% ✓
            </div>
            <div style="margin-bottom: 8px;">
              <strong>Section 6 - Acknowledgments:</strong> 100% ✓
            </div>
          </div>
          
          <div style="margin-top: 20px; padding: 10px; background: #f0fdf4; border-radius: 6px;">
            <strong>Agent Recommendation:</strong> Application ready for underwriting. Minor information gaps will not delay initial review.
          </div>
        </div>
      `;
      
      openModal('1003 Application Completeness Map', content);
    }

    function showAgentDetails(agentType) {
      let agent = loanData.agents.income;
      let title = 'Income Verification Agent';
      
      if (agentType === 'asset') {
        agent = loanData.agents.docs;
        title = 'Asset & Reserve Analysis Agent';
      }
      
      const content = `
        <div style="font-size: 13px;">
          <div style="margin-bottom: 16px;">
            <strong>Status:</strong> <span class="status-pill ${agent.status === 'Warning' ? 'status-warn' : 'status-ok'}">${agent.status}</span>
          </div>
          
          <h4 style="margin: 16px 0 8px 0;">Agent Findings:</h4>
          ${agent.findings.map(finding => `
            <div class="agent-log-item">
              <div class="agent-log-time">${getRandomTime()}</div>
              ${finding}
            </div>
          `).join('')}
          
          <div style="margin-top: 20px;">
            <button onclick="simulateAgentUpdate('${agentType}')" style="padding: 8px 16px; background: #111827; color: white; border: none; border-radius: 6px; cursor: pointer;">
              Refresh Agent Analysis
            </button>
          </div>
        </div>
      `;
      
      openModal(title, content);
    }

    function showNeedsList() {
      const content = `
        <div style="font-size: 13px;">
          <h3 style="margin: 0 0 12px 0;">Outstanding Document Needs (6 items)</h3>
          
          <div style="margin-bottom: 10px; padding: 10px; background: #fef9c3; border-radius: 6px; border-left: 3px solid #eab308;">
            <strong>High Priority (3 items)</strong>
          </div>
          
          <div class="agent-log-item" style="border-left-color: #eab308;">
            <strong>Chase Business Bank Statements</strong><br>
            Required: Oct-Dec 2024 (3 months)<br>
            Reason: Reserve calculation requires 9 months of statements
          </div>
          
          <div class="agent-log-item" style="border-left-color: #eab308;">
            <strong>Homeowners Insurance Declaration</strong><br>
            Required: Policy renewal or new declaration<br>
            Reason: Current policy expires before closing date
          </div>
          
          <div class="agent-log-item" style="border-left-color: #eab308;">
            <strong>Final Paystub - Daniel Santos</strong><br>
            Required: Most recent paystub (2024)<br>
            Reason: Verification of Employment (VOE) requirement
          </div>
          
          <div style="margin: 16px 0 10px 0; padding: 10px; background: #f0fdf4; border-radius: 6px; border-left: 3px solid #10b981;">
            <strong>Medium Priority (3 items)</strong>
          </div>
          
          <div class="agent-log-item">
            <strong>Letter of Explanation - Large Deposit</strong><br>
            Required: Explain $16,400 deposit on Feb 12, 2025<br>
            Reason: AUS flagged for manual review
          </div>
          
          <div style="margin-top: 20px;">
            <button onclick="closeModal(); showNotification('Needs list exported to email')" 
              style="padding: 8px 16px; background: #111827; color: white; border: none; border-radius: 6px; cursor: pointer; margin-right: 8px;">
              Email Needs List to Broker
            </button>
            <button onclick="closeModal(); showNotification('Needs list updated')" 
              style="padding: 8px 16px; background: #f9fafb; border: 1px solid #d1d5db; border-radius: 6px; cursor: pointer;">
              Mark Items as Received
            </button>
          </div>
        </div>
      `;
      
      openModal('Document Needs List', content);
    }

    function showExceptions() {
      const content = `
        <div style="font-size: 13px;">
          <h3 style="margin: 0 0 12px 0;">Guideline Exceptions & Compensating Factors</h3>
          
          <div style="margin-bottom: 16px; padding: 12px; background: #fee2e2; border-radius: 6px; border-left: 3px solid #ef4444;">
            <strong>Exception Required:</strong> Reserve Shortfall<br>
            <div style="margin-top: 6px; font-size: 12px;">
              Current: 6 months | Required: 9 months | Gap: 3 months
            </div>
          </div>
          
          <h4 style="margin: 16px 0 8px 0;">Compensating Factors Identified:</h4>
          
          <div class="agent-log-item">
            <strong>Strong DSCR: 1.32x</strong><br>
            Property cash flow exceeds minimum requirement by 15%
          </div>
          
          <div class="agent-log-item">
            <strong>Conservative LTV: 78%</strong><br>
            LTV is 2% below maximum allowed, indicating lower risk
          </div>
          
          <div class="agent-log-item">
            <strong>Excellent Credit Profile</strong><br>
            Primary borrower credit score: 742<br>
            No derogatory credit in past 24 months
          </div>
          
          <div class="agent-log-item">
            <strong>Strong Business Performance</strong><br>
            Self-employment income shows 12% YoY growth<br>
            Consistent deposits over 24-month period
          </div>
          
          <div style="margin-top: 20px; padding: 12px; background: #f0fdf4; border-radius: 6px;">
            <strong>Agent Recommendation:</strong><br>
            Reserve exception is supportable with compensating factors. Consider requesting additional 3 months reserves as condition or proceed with exception approval.
          </div>
          
          <div style="margin-top: 20px;">
            <button onclick="requestException()" 
              style="padding: 8px 16px; background: #111827; color: white; border: none; border-radius: 6px; cursor: pointer; margin-right: 8px;">
              Request Exception Approval
            </button>
            <button onclick="addCondition()" 
              style="padding: 8px 16px; background: #f9fafb; border: 1px solid #d1d5db; border-radius: 6px; cursor: pointer;">
              Add as Condition
            </button>
          </div>
        </div>
      `;
      
      openModal('Exceptions & Compensating Factors', content);
    }

    function acceptNeedsList() {
      showNotification('AI Needs List accepted and locked');
      setTimeout(() => {
        const docsBadge = document.querySelector('.nav-item:nth-child(6) .badge');
        if (docsBadge) {
          docsBadge.textContent = '24/24';
          docsBadge.style.background = '#10b98133';
        }
      }, 500);
    }

    function rerunConditions() {
      showNotification('Re-running Predicted Conditions Agent...');
      setTimeout(() => {
        showNotification('✓ Predicted Conditions updated - 3 new conditions added');
        addActivityLog('Predicted Conditions Agent', 'Completed analysis - Identified 3 additional PTCs based on guideline review');
      }, 2000);
    }

    function generateSummary() {
      const content = `
        <div style="font-size: 13px;">
          <h3 style="margin: 0 0 12px 0;">AI-Generated Underwriting Summary</h3>
          
          <div style="line-height: 1.6;">
            <p><strong>Loan Overview:</strong><br>
            Self-employed borrowers (Maria Santos - business owner, Daniel Santos - W-2 employee) seeking financing for non-owner occupied investment property under NQM Flex 12-Month Bank Statement program.</p>
            
            <p><strong>Strengths:</strong></p>
            <ul style="margin: 0; padding-left: 20px;">
              <li>Strong debt service coverage ratio (1.32x) indicates property generates sufficient cash flow</li>
              <li>Conservative LTV (78%) provides good equity cushion</li>
              <li>Stable self-employment income with positive YoY trend (+12%)</li>
              <li>Excellent credit profile with no recent derogatory marks</li>
              <li>Low overall DTI (41%) well within acceptable parameters</li>
            </ul>
            
            <p><strong>Areas of Concern:</strong></p>
            <ul style="margin: 0; padding-left: 20px;">
              <li>Reserve shortfall: 6 months available vs 9 months required (gap of 3 months)</li>
              <li>Outstanding documentation for complete reserve verification</li>
              <li>Large deposit requiring LOE for proper sourcing</li>
              <li>HOI policy expiration requires renewal before closing</li>
            </ul>
            
            <p><strong>Recommendation:</strong><br>
            <span style="background: #dcfce7; padding: 4px 8px; border-radius: 4px; display: inline-block; margin-top: 4px;">
              APPROVE with conditions
            </span></p>
            
            <p style="margin-top: 12px;">Loan demonstrates strong fundamentals with compensating factors that adequately offset reserve shortfall. Recommend conditional approval pending receipt of outstanding documentation and reserve exception approval from credit risk.</p>
          </div>
          
          <div style="margin-top: 20px;">
            <button onclick="exportSummary()" 
              style="padding: 8px 16px; background: #111827; color: white; border: none; border-radius: 6px; cursor: pointer; margin-right: 8px;">
              Export to PDF
            </button>
            <button onclick="closeModal()" 
              style="padding: 8px 16px; background: #f9fafb; border: 1px solid #d1d5db; border-radius: 6px; cursor: pointer;">
              Close
            </button>
          </div>
        </div>
      `;
      
      openModal('AI-Generated Underwriting Summary', content);
    }

    function simulateAgentUpdate(agentType) {
      showNotification(`${agentType.toUpperCase()} Agent refreshing analysis...`);
      setTimeout(() => {
        showNotification(`✓ ${agentType.toUpperCase()} Agent analysis completed`);
        addActivityLog(`${agentType} Agent`, `Completed refresh analysis - no changes detected`);
      }, 1500);
    }

    function requestException() {
      closeModal();
      showNotification('Exception request submitted to Credit Risk for approval');
      addActivityLog('Exception Request', 'Reserve shortfall exception submitted for approval');
    }

    function addCondition() {
      closeModal();
      showNotification('Condition added: Provide 3 additional months reserves prior to closing');
      addActivityLog('Condition Added', 'PTC: Provide 3 months additional reserves');
    }

    function exportSummary() {
      closeModal();
      showNotification('UW Summary exported to PDF and saved to loan file');
    }

