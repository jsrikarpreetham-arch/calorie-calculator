import { useState, useEffect } from "react";

const activityLevels = [
  { label: "Sedentary", desc: "Little or no exercise", factor: 1.2 },
  { label: "Light", desc: "1–3 days/week", factor: 1.375 },
  { label: "Moderate", desc: "3–5 days/week", factor: 1.55 },
  { label: "Active", desc: "6–7 days/week", factor: 1.725 },
  { label: "Very Active", desc: "Hard exercise daily", factor: 1.9 },
];

const goals = [
  { label: "Lose Weight", icon: "↓", offset: -500 },
  { label: "Maintain", icon: "→", offset: 0 },
  { label: "Gain Muscle", icon: "↑", offset: +500 },
];

export default function CalorieCalculator() {
  const [form, setForm] = useState({
    age: "",
    gender: "male",
    weight: "",
    height: "",
    unit: "metric",
    activity: 1,
    goal: 1,
  });
  const [result, setResult] = useState(null);
  const [animated, setAnimated] = useState(false);

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const calculate = () => {
    let { age, gender, weight, height, unit, activity, goal } = form;
    age = parseFloat(age);
    weight = parseFloat(weight);
    height = parseFloat(height);
    if (!age || !weight || !height || age <= 0 || weight <= 0 || height <= 0) return;

    // Convert to metric if imperial
    if (unit === "imperial") {
      weight = weight * 0.453592; // lbs → kg
      height = height * 2.54;    // inches → cm
    }

    // Mifflin-St Jeor BMR
    let bmr =
      gender === "male"
        ? 10 * weight + 6.25 * height - 5 * age + 5
        : 10 * weight + 6.25 * height - 5 * age - 161;

    const tdee = bmr * activityLevels[activity].factor;
    const goalCalories = tdee + goals[goal].offset;

    setResult({
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      goal: Math.round(goalCalories),
      protein: Math.round((goalCalories * 0.3) / 4),
      carbs: Math.round((goalCalories * 0.4) / 4),
      fat: Math.round((goalCalories * 0.3) / 9),
    });
    setAnimated(false);
    setTimeout(() => setAnimated(true), 10);
  };

  const macroBar = (label, grams, color, pct) => (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <span style={{ fontSize: 13, color: "#94a3b8", fontFamily: "'DM Mono', monospace" }}>{label}</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: "#f1f5f9" }}>{grams}g</span>
      </div>
      <div style={{ background: "#1e293b", borderRadius: 99, height: 8, overflow: "hidden" }}>
        <div
          style={{
            width: animated ? `${pct}%` : "0%",
            height: "100%",
            background: color,
            borderRadius: 99,
            transition: "width 0.9s cubic-bezier(.22,1,.36,1)",
          }}
        />
      </div>
    </div>
  );

  const inp = (key, placeholder, type = "number") => (
    <input
      type={type}
      placeholder={placeholder}
      value={form[key]}
      onChange={(e) => set(key, e.target.value)}
      style={{
        width: "100%",
        background: "#0f172a",
        border: "1.5px solid #334155",
        borderRadius: 10,
        color: "#f1f5f9",
        padding: "11px 14px",
        fontSize: 15,
        outline: "none",
        fontFamily: "'DM Mono', monospace",
        boxSizing: "border-box",
        transition: "border-color 0.2s",
      }}
      onFocus={(e) => (e.target.style.borderColor = "#38bdf8")}
      onBlur={(e) => (e.target.style.borderColor = "#334155")}
    />
  );

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #020617 0%, #0f172a 60%, #0c1a2e 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px 16px",
      fontFamily: "'DM Sans', sans-serif",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=DM+Mono:wght@400;500&family=Bebas+Neue&display=swap" rel="stylesheet" />

      <div style={{ width: "100%", maxWidth: 480 }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 11, letterSpacing: 4, color: "#38bdf8", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", marginBottom: 8 }}>
            Daily Intake Planner
          </div>
          <h1 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 56,
            color: "#f1f5f9",
            margin: 0,
            letterSpacing: 2,
            lineHeight: 1,
          }}>
            CALORIE<br />
            <span style={{ color: "#38bdf8" }}>CALC</span>
          </h1>
        </div>

        {/* Card */}
        <div style={{
          background: "rgba(15,23,42,0.85)",
          border: "1px solid #1e293b",
          borderRadius: 20,
          padding: "28px 24px",
          backdropFilter: "blur(12px)",
          boxShadow: "0 25px 50px rgba(0,0,0,0.5)",
        }}>
          {/* Unit Toggle */}
          <div style={{ display: "flex", background: "#0f172a", borderRadius: 10, padding: 4, marginBottom: 20 }}>
            {["metric", "imperial"].map((u) => (
              <button key={u} onClick={() => set("unit", u)} style={{
                flex: 1, padding: "8px 0", borderRadius: 8, border: "none", cursor: "pointer",
                background: form.unit === u ? "#38bdf8" : "transparent",
                color: form.unit === u ? "#0f172a" : "#64748b",
                fontWeight: 700, fontSize: 13, fontFamily: "'DM Sans', sans-serif",
                transition: "all 0.2s",
              }}>
                {u === "metric" ? "Metric (kg/cm)" : "Imperial (lbs/in)"}
              </button>
            ))}
          </div>

          {/* Gender */}
          <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
            {["male", "female"].map((g) => {
              const isSelected = form.gender === g;
              const isFemale = g === "female";
              const selectedColor = isFemale ? "#ec4899" : "#38bdf8";
              const selectedBg = isFemale ? "rgba(236,72,153,0.1)" : "rgba(56,189,248,0.1)";
              return (
                <button key={g} onClick={() => set("gender", g)} style={{
                  flex: 1, padding: "10px 0", borderRadius: 10, border: "1.5px solid",
                  borderColor: isSelected ? selectedColor : "#334155",
                  background: isSelected ? selectedBg : "transparent",
                  color: isSelected ? selectedColor : "#64748b",
                  fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                  transition: "all 0.2s",
                }}>
                  {g === "male" ? "♂ Male" : "♀ Female"}
                </button>
              );
            })}
          </div>

          {/* Inputs */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 16 }}>
            <div>
              <label style={{ fontSize: 11, color: "#64748b", fontFamily: "'DM Mono', monospace", letterSpacing: 1, display: "block", marginBottom: 5 }}>AGE</label>
              {inp("age", "yrs")}
            </div>
            <div>
              <label style={{ fontSize: 11, color: "#64748b", fontFamily: "'DM Mono', monospace", letterSpacing: 1, display: "block", marginBottom: 5 }}>WEIGHT</label>
              {inp("weight", form.unit === "metric" ? "kg" : "lbs")}
            </div>
            <div>
              <label style={{ fontSize: 11, color: "#64748b", fontFamily: "'DM Mono', monospace", letterSpacing: 1, display: "block", marginBottom: 5 }}>HEIGHT</label>
              {inp("height", form.unit === "metric" ? "cm" : "in")}
            </div>
          </div>

          {/* Activity */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 11, color: "#64748b", fontFamily: "'DM Mono', monospace", letterSpacing: 1, display: "block", marginBottom: 8 }}>ACTIVITY LEVEL</label>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {activityLevels.map((a, i) => (
                <button key={i} onClick={() => set("activity", i)} title={a.desc} style={{
                  flex: "1 1 auto", padding: "8px 4px", borderRadius: 9, border: "1.5px solid",
                  borderColor: form.activity === i ? "#38bdf8" : "#334155",
                  background: form.activity === i ? "rgba(56,189,248,0.1)" : "transparent",
                  color: form.activity === i ? "#38bdf8" : "#64748b",
                  fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "'DM Mono', monospace",
                  transition: "all 0.2s",
                }}>
                  {a.label}
                </button>
              ))}
            </div>
          </div>

          {/* Goal */}
          <div style={{ marginBottom: 24 }}>
            <label style={{ fontSize: 11, color: "#64748b", fontFamily: "'DM Mono', monospace", letterSpacing: 1, display: "block", marginBottom: 8 }}>YOUR GOAL</label>
            <div style={{ display: "flex", gap: 10 }}>
              {goals.map((g, i) => (
                <button key={i} onClick={() => set("goal", i)} style={{
                  flex: 1, padding: "10px 0", borderRadius: 10, border: "1.5px solid",
                  borderColor: form.goal === i ? "#38bdf8" : "#334155",
                  background: form.goal === i ? "rgba(56,189,248,0.1)" : "transparent",
                  color: form.goal === i ? "#38bdf8" : "#64748b",
                  fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                  transition: "all 0.2s",
                }}>
                  {g.icon} {g.label}
                </button>
              ))}
            </div>
          </div>

          {/* Calculate Button */}
          <button onClick={calculate} style={{
            width: "100%", padding: "14px 0", borderRadius: 12, border: "none",
            background: "linear-gradient(90deg, #0ea5e9, #38bdf8)",
            color: "#0f172a", fontSize: 16, fontWeight: 700, cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif", letterSpacing: 1,
            boxShadow: "0 4px 24px rgba(56,189,248,0.3)",
            transition: "transform 0.1s, box-shadow 0.2s",
          }}
            onMouseDown={(e) => (e.target.style.transform = "scale(0.98)")}
            onMouseUp={(e) => (e.target.style.transform = "scale(1)")}
          >
            CALCULATE →
          </button>
        </div>

        {/* Results */}
        {result && (
          <div style={{
            marginTop: 20,
            background: "rgba(15,23,42,0.9)",
            border: "1px solid #1e293b",
            borderRadius: 20,
            padding: "24px",
            boxShadow: "0 25px 50px rgba(0,0,0,0.4)",
            opacity: animated ? 1 : 0,
            transform: animated ? "translateY(0)" : "translateY(12px)",
            transition: "opacity 0.5s ease, transform 0.5s ease",
          }}>
            <div style={{ fontSize: 11, color: "#38bdf8", letterSpacing: 3, fontFamily: "'DM Mono', monospace", marginBottom: 20, textTransform: "uppercase" }}>
              Your Results
            </div>

            {/* Big calorie number */}
            <div style={{ textAlign: "center", marginBottom: 24, padding: "20px 0", borderBottom: "1px solid #1e293b" }}>
              <div style={{ fontSize: 11, color: "#64748b", fontFamily: "'DM Mono', monospace", letterSpacing: 2, marginBottom: 4 }}>DAILY TARGET</div>
              <div style={{
                fontFamily: "'Bebas Neue', sans-serif", fontSize: 80, color: "#38bdf8",
                lineHeight: 1, letterSpacing: 2,
              }}>
                {result.goal.toLocaleString()}
              </div>
              <div style={{ fontSize: 14, color: "#94a3b8" }}>calories / day</div>
            </div>

            {/* BMR & TDEE */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
              {[
                { label: "BMR", val: result.bmr, desc: "Base metabolic rate" },
                { label: "TDEE", val: result.tdee, desc: "Total daily expenditure" },
              ].map((s) => (
                <div key={s.label} style={{
                  background: "#0f172a", borderRadius: 12, padding: "14px",
                  border: "1px solid #1e293b",
                }}>
                  <div style={{ fontSize: 11, color: "#64748b", fontFamily: "'DM Mono', monospace", letterSpacing: 1 }}>{s.label}</div>
                  <div style={{ fontSize: 26, fontFamily: "'Bebas Neue', sans-serif", color: "#f1f5f9", letterSpacing: 1 }}>{s.val.toLocaleString()}</div>
                  <div style={{ fontSize: 11, color: "#475569" }}>{s.desc}</div>
                </div>
              ))}
            </div>

            {/* Macros */}
            <div>
              <div style={{ fontSize: 11, color: "#64748b", fontFamily: "'DM Mono', monospace", letterSpacing: 2, marginBottom: 14 }}>MACRONUTRIENTS</div>
              {macroBar("Protein", result.protein, "linear-gradient(90deg,#38bdf8,#0ea5e9)", 30)}
              {macroBar("Carbohydrates", result.carbs, "linear-gradient(90deg,#a78bfa,#7c3aed)", 40)}
              {macroBar("Fat", result.fat, "linear-gradient(90deg,#fb923c,#ea580c)", 30)}
            </div>

            <p style={{ fontSize: 11, color: "#334155", marginTop: 16, marginBottom: 0, fontFamily: "'DM Mono', monospace", lineHeight: 1.6 }}>
              * Based on Mifflin-St Jeor equation. Consult a nutritionist for personalized advice.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
