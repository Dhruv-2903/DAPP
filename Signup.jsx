import { useNavigate, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import PageLayout from "../components/PageLayout";

export default function Signup() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const role = params.get("role");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [signupSuccess, setSignupSuccess] = useState(false); // NEW

  const handleSignup = async () => {
    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const userId = userCredential.user.uid;
      await setDoc(doc(db, "users", userId), { role });
      setSignupSuccess(true); // trigger navigation
    } catch (err) {
      console.error("Signup error:", err);
      if (err.code === "auth/email-already-in-use") {
        setError("Email already registered. Please login.");
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Navigate when signupSuccess becomes true
  useEffect(() => {
    if (signupSuccess) {
      navigate(`/login?role=${role}`, { replace: true });
    }
  }, [signupSuccess]);

  return (
    <PageLayout title={`Signup as ${role}`}>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={inputStyle}
        disabled={loading}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={inputStyle}
        disabled={loading}
      />
      <button onClick={handleSignup} style={btnStyle} disabled={loading}>
        {loading ? "Signing up..." : "Signup"}
      </button>
    </PageLayout>
  );
}

const inputStyle = { width: "100%", padding: "10px", marginBottom: "12px" };
const btnStyle = {
  width: "100%",
  padding: "10px",
  background: "#16a34a",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};
