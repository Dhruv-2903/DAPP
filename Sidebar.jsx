export default function Sidebar({ role }) {
  return (
    <div style={sidebarStyle}>
      <h3>{role.toUpperCase()}</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>Dashboard</li>
        <li>Credentials</li>
        <li>Settings</li>
      </ul>
    </div>
  );
}

const sidebarStyle = {
  width: "220px",
  background: "#020617",
  padding: "20px",
  height: "100vh",
  borderRight: "1px solid #1e293b",
};
