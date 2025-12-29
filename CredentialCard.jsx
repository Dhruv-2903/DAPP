export default function CredentialCard({
  title,
  institution,
  issuedOn,
  status,
}) {
  const statusColor = {
    verified: "#16a34a",
    pending: "#eab308",
    revoked: "#dc2626",
  };

  return (
    <div className="credential-card">
      <div className="card-header">
        <h3>{title}</h3>
        <span
          className="status-badge"
          style={{ background: statusColor[status] }}
        >
          {status.toUpperCase()}
        </span>
      </div>

      <p className="institution">{institution}</p>
      <p className="date">Issued on: {issuedOn}</p>

      <div className="card-actions">
        <button className="secondary">View</button>
        <button>Share</button>
      </div>
    </div>
  );
}
