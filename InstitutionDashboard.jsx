import DashboardLayout from "../components/DashboardLayout";

export default function InstitutionDashboard() {
  return (
    <DashboardLayout role="institution">
      <h2>Issue Credentials</h2>

      <div className="card">
        <h3>Issue New Credential</h3>
        <p>Create and assign credentials to students</p>
        <button>Issue Credential</button>
      </div>

      <div className="card">
        <h3>Issued Credentials</h3>
        <p>Total issued: 124</p>
        <button>View All</button>
      </div>
    </DashboardLayout>
  );
}
