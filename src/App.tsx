import { useState } from "react";
import "./App.css";
import { Dashboard } from "./components/Dashboard";
import { TeacherDashboard } from "./components/TeacherDashboard";

type View = "students" | "teachers";

function App() {
  const [view, setView] = useState<View>("students");

  return (
    <>
      <div className="content-button" /* sem role */>
        <button
          type="button"
          className={`tab ${view === "students" ? "active" : ""}`}
          aria-pressed={view === "students"}
          onClick={() => setView("students")}
        >
          <span aria-hidden>🎓</span> Alunos
        </button>

        <button
          type="button"
          className={`tab ${view === "teachers" ? "active" : ""}`}
          aria-pressed={view === "teachers"}
          onClick={() => setView("teachers")}
        >
          <span aria-hidden>👨‍🏫</span> Professores
        </button>
      </div>

      {view === "students" ? <Dashboard /> : <TeacherDashboard />}
    </>
  );
}

export default App;
