import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <div style={navStyle}>
      <h2 style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
        🎓 CredChain
      </h2>

      <div style={{ display: "flex", gap: "15px" }}>
        <button onClick={() => navigate("/")}>Home</button>
        <button onClick={() => navigate("/login")}>Login</button>
      </div>
    </div>
  );
}

const navStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 40px",
  background: "#020617",
  borderBottom: "1px solid #1e293b",
};
