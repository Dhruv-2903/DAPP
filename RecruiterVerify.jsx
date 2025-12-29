import DashboardLayout from "../components/DashboardLayout";

export default function RecruiterVerify() {
  return (
    <DashboardLayout role="recruiter">
      <h2>Verify Credentials</h2>

      <div className="card">
        <h3>Credential Verification</h3>
        <p>Paste credential ID to verify authenticity</p>

        <input
          placeholder="Credential ID"
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "10px",
            marginBottom: "10px",
            borderRadius: "6px",
            border: "none",
          }}
        />

        <button>Verify</button>
      </div>

      <div className="card">
        <h3>Recent Verifications</h3>
        <p>No recent activity</p>
      </div>
    </DashboardLayout>
  );
}
