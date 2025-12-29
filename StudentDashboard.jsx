import DashboardLayout from "../components/DashboardLayout";
import CredentialCard from "../components/CredentialCard";

export default function StudentDashboard() {
  return (
    <DashboardLayout role="student">
      <h2>Your Credentials</h2>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <CredentialCard
          title="B.Tech Computer Science"
          institution="XYZ University"
          issuedOn="12 Aug 2024"
          status="verified"
        />

        <CredentialCard
          title="Blockchain Certification"
          institution="ABC Institute"
          issuedOn="5 Jan 2025"
          status="pending"
        />
      </div>
    </DashboardLayout>
  );
}
