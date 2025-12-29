import Navbar from "./Navbar";

export default function PageLayout({ title, children }) {
  return (
    <>
      <Navbar />
      <div style={{ padding: "40px" }}>
        <h1>{title}</h1>
        <div style={{ marginTop: "20px" }}>{children}</div>
      </div>
    </>
  );
}
