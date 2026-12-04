const alertCounts = [
  ["Critical Alerts", 2],
  ["High Alerts", 4],
  ["Medium Alerts", 5],
  ["Total Alerts", 12],
] as const;

const incidentCounts = [["Open", 1], ["In Progress", 3], ["Closed", 1]] as const;
const days = ["Nov 27", "Nov 28", "Nov 29", "Nov 30", "Dec 1", "Dec 2", "Dec 3", "Dec 4"];
const events = [5, 27, 19, 10, 22, 11, 37, 19];
const alerts = [0, 0, 0, 0, 0, 0, 0, 12];
const recentAlerts = [
  ["DET-04", "Privileged access changed (PRIVILEGE_ESCALATION)", "HIGH"],
  ["DET-04", "Privileged access changed (GROUP_MEMBERSHIP_CHANGE)", "HIGH"],
  ["DET-02", "MFA denial burst followed by approval", "HIGH"],
  ["DET-03", "Authentication SUCCESS for terminated account", "CRITICAL"],
  ["DET-03", "Authentication SUCCESS for terminated account", "CRITICAL"],
  ["DET-03", "Authentication FAILURE for terminated account", "HIGH"],
];

export function SiemPreview() {
  return (
    <figure className="dashboard" role="img" aria-label="Barbie’s DreamSOC dashboard preview, showing alert totals, incident status, event trends, and recent high-priority alerts">
      <div aria-hidden="true">
        <div className="siem-preview-header">
          <strong>Barbie’s DreamSOC</strong><span>│ ⌂ Dashboard</span><span className="siem-preview-refresh">Refresh ⟳</span>
        </div>
        <div className="siem-preview-body">
          <div className="siem-preview-sidebar">
            {["⌂", "▣", "♧", "▱", "◇", "♙", "◉", "⇥"].map(icon => <span key={icon}>{icon}</span>)}
          </div>
          <div className="siem-preview-content">
            <div className="siem-preview-counts">
              {alertCounts.map(([label, count]) => <div key={label}><span>{label}</span><b>{count}</b></div>)}
            </div>
            <div className="siem-preview-incidents">
              <strong>Incident Status</strong>
              {incidentCounts.map(([label, count]) => <div key={label}><b>{count}</b><span>{label}</span></div>)}
            </div>
            <div className="siem-preview-trends">
              <strong>Event &amp; Alert Trends (7 days)</strong>
              <div className="siem-preview-chart">
                <div><span>■ Alerts</span><span>■ Events</span></div>
                <svg viewBox="0 0 540 180">
                  {[40, 30, 20, 10, 0].map((value, index) => (
                    <g key={value}>
                      <path d={`M24 ${8 + index * 39}H522`} stroke="#f65398" strokeWidth=".6" />
                      <text x="20" y={12 + index * 39} textAnchor="end">{value}</text>
                    </g>
                  ))}
                  <path d="M24 8V164H522" stroke="#a78796" fill="none" />
                  {[[events, "#efb700"], [alerts, "#27bee9"]].map(([series, color]) => {
                    const points = (series as number[]).map((value, index) => [24 + index * (498 / 7), 164 - value * 3.9]);
                    return (
                      <g key={color as string} stroke={color as string}>
                        <polyline points={points.map(point => point.join(",")).join(" ")} fill="none" />
                        {points.map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.3" fill="#ffedf5" />)}
                      </g>
                    );
                  })}
                  {days.map((day, index) => <text key={day} x={24 + index * (498 / 7)} y="175" textAnchor="middle">{day}</text>)}
                </svg>
              </div>
            </div>
            <div className="siem-preview-recent">
              <table>
                <caption>Recent High-Priority Alerts</caption>
                <thead><tr><th>Rule</th><th>Description</th><th>Severity</th></tr></thead>
                <tbody>
                  {recentAlerts.map(([rule, description, severity], index) => (
                    <tr key={index}><td>{rule}</td><td>{description}</td><td>{severity}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
