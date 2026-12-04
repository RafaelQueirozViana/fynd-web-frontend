import React from "react";

export default function StatCard({ text, value, labelText }) {
  return (
    <div className="statistic-card">
      <span className="statistic-number">{value ?? 0}</span>
      <p className="statistic-label">{labelText || text}</p>
    </div>
  );
}
