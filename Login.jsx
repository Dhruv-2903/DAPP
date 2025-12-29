import { useNavigate, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { auth, db } from "../firebase";
import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import PageLayout from "../components/PageLayout";

export default function Login() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const role = params.get("role");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🚨 Prevent invalid access
  useEffect(() => {
    if (!role) {
      navigate("/");
    }
  }, [role, navigate]);

  // ✅ Redirect ONLY after Firebase confirms auth
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user && role) {
        navigate(`/${role}`, { replace: true });
      }
    });

    return () => unsubscribe();
  }, [navigate, role]);

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const userId = userCredential.user.uid;
      const docRef = doc(db, "users", userId);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists() || docSnap.data().role !== role) {
        await signOut(auth);
        setError("Role mismatch! Please login using correct role.");
        return;
      }
    } catch (err) {
      console.error(err);
      if (err.code === "auth/user-not-found") {
        setError("User not found. Please signup.");
      } else if (err.code === "auth/wrong-password") {
        setError("Incorrect password.");
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageLayout title={`Login as ${role}`}>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={loading}
        style={inputStyle}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        disabled={loading}
        style={inputStyle}
      />

      <button onClick={handleLogin} disabled={loading} style={btnStyle}>
        {loading ? "Logging in..." : "Login"}
      </button>
    </PageLayout>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "12px",
};

const btnStyle = {
  width: "100%",
  padding: "10px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};
