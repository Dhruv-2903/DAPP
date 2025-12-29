import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function DashboardLayout({ role, children }) {
  return (
    <>
      <Navbar />
      <div style={{ display: "flex" }}>
        <Sidebar role={role} />
        <div style={{ padding: "40px", width: "100%" }}>{children}</div>
      </div>
    </>
  );
}
