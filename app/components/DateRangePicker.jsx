import React, { useState } from "react";

export function DateRangePicker({ onChange }) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const handleStartChange = (e) => {
    setStartDate(e.target.value);
    if (onChange) onChange({ startDate: e.target.value, endDate });
  };

  const handleEndChange = (e) => {
    setEndDate(e.target.value);
    if (onChange) onChange({ startDate, endDate: e.target.value });
  };

  return (
    <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
      <label>
        Start:
        <input type="date" value={startDate} onChange={handleStartChange} />
      </label>

      <label>
        End:
        <input type="date" value={endDate} onChange={handleEndChange} />
      </label>
    </div>
  );
}
