
import React, { useEffect, useState } from "react";
import data from "./dropdowns.json";

function App() {
  const [form, setForm] = useState({
    make: "", model: "", fuel: "", engine: "", year: "", month: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Calculation logic not implemented in this demo.");
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1>Kenya Import Duty Calculator</h1>
      <form onSubmit={handleSubmit} style={{ maxWidth: 400 }}>
        <label>Make:<br/>
          <select name="make" value={form.make} onChange={handleChange}>
            <option value="">Select Make</option>
            {data.makes.map((m, i) => <option key={i} value={m}>{m}</option>)}
          </select>
        </label><br/><br/>

        <label>Model:<br/>
          <select name="model" value={form.model} onChange={handleChange}>
            <option value="">Select Model</option>
            {data.models.map((m, i) => <option key={i} value={m}>{m}</option>)}
          </select>
        </label><br/><br/>

        <label>Fuel Type:<br/>
          <select name="fuel" value={form.fuel} onChange={handleChange}>
            <option value="">Select Fuel</option>
            {data.fuelTypes.map((f, i) => <option key={i} value={f}>{f}</option>)}
          </select>
        </label><br/><br/>

        <label>Engine Capacity:<br/>
          <select name="engine" value={form.engine} onChange={handleChange}>
            <option value="">Select Capacity</option>
            {data.engineCapacities.map((e, i) => <option key={i} value={e}>{e}</option>)}
          </select>
        </label><br/><br/>

        <label>Year of Manufacture:<br/>
          <select name="year" value={form.year} onChange={handleChange}>
            <option value="">Select Year</option>
            {data.years.map((y, i) => <option key={i} value={y}>{y}</option>)}
          </select>
        </label><br/><br/>

        <label>Month:<br/>
          <select name="month" value={form.month} onChange={handleChange}>
            <option value="">Select Month</option>
            {data.months.map((m, i) => <option key={i} value={m}>{m}</option>)}
          </select>
        </label><br/><br/>

        <button type="submit">Calculate</button>
      </form>
    </div>
  );
}

export default App;
