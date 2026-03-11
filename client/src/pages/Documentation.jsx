import React from "react";

const Documentation = () => {
  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <iframe
        src="/foodeli-docs.html"
        title="Documentation"
        style={{
          width: "100%",
          height: "100%",
          border: "none"
        }}
      />
    </div>
  );
};

export default Documentation;