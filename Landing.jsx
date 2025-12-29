import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="center-screen">
      <h1>🎓 Campus Credential DApp</h1>
      <p>Secure, verifiable academic credentials</p>

      <div className="btn-group">
        <button onClick={() => navigate("/student")}>Student</button>
        <button onClick={() => navigate("/institution")}>Institution</button>
        <button onClick={() => navigate("/recruiter")}>Recruiter</button>
      </div>
    </div>
  );
}
