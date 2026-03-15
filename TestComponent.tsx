import React, { useState } from "react";

type TestComponentProps = {
  title?: string;
};

const TestComponent: React.FC<TestComponentProps> = ({ title = "Test Component" }) => {
  const [clicked, setClicked] = useState(false);

  return (
    <section
      style={{
        border: "1px solid #d1d5db",
        borderRadius: "8px",
        padding: "16px",
        maxWidth: "420px",
        fontFamily: "sans-serif",
      }}
    >
      <h2 style={{ marginTop: 0 }}>{title}</h2>
      <p style={{ color: "#4b5563" }}>
        This is a simple reusable component for testing UI rendering.
      </p>
      <button
        type="button"
        onClick={() => setClicked(true)}
        style={{
          background: "#111827",
          color: "#ffffff",
          border: "none",
          borderRadius: "6px",
          padding: "8px 12px",
          cursor: "pointer",
        }}
      >
        Run Test Action
      </button>
      {clicked && (
        <p style={{ marginTop: "10px", color: "#059669", fontWeight: 600 }}>
          Success: interaction works.
        </p>
      )}
    </section>
  );
};

export default TestComponent;
