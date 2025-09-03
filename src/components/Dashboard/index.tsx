import { useEffect, useState } from "react";
import { Filter } from "../Filter";
import { List } from "../List";
import { StyledContainer } from "./style";
import type { DegreesClass, Student } from "../../types";
import { api } from "../../services/api";
import { StudentChart } from "../StudentChart";
import { GenerateButton } from "../GenerateButton";

export function Dashboard() {
  const [degrees, setDegrees] = useState<DegreesClass>({});
  const [filter, setFilter] = useState<number>(0);
  const [allStudents, setAllStudents] = useState<Student[]>([]);

  function handleUpdateStudent(id: number, updatedStudent?: Partial<Student>) {
    if (updatedStudent) {
      setAllStudents((prev) =>
        prev.map((student) =>
          student.id === id ? { ...student, ...updatedStudent } : student
        )
      );
    } else {
      setAllStudents((prev) => prev.filter((student) => student.id !== id));
    }
  }
  async function fetchData() {
    try {
      const degreesResponse = await api.get("/degrees");
      const degreesMap = Object.fromEntries(
        degreesResponse.data.map(
          (degree: { id: string | number; name: string }) => [degree.id, degree]
        )
      );
      setDegrees(degreesMap);
    } catch (error) {
      console.error("Erro ao buscar dados:", error);
    }
  }

  const handleRefreshStudents = async () => {
    try {
      const studentsResponse = await api.get("/students");
      setAllStudents(studentsResponse.data);
    } catch (error) {
      console.error("Erro ao atualizar alunos:", error);
    }
  };
  useEffect(() => {
    fetchData();
    handleRefreshStudents();
  }, []);

  return (
    <StyledContainer>
      <div className="header-row">
        <h1>Gestão de Alunos</h1>
        <Filter filter={filter} onFilterChange={setFilter} degrees={degrees} />
        <GenerateButton onGenerate={handleRefreshStudents} />
        <StudentChart students={allStudents} degrees={degrees} />
        <List
          filter={filter}
          degrees={degrees}
          onUpdateStudent={handleUpdateStudent}
          allStudents={allStudents}
        />
      </div>
    </StyledContainer>
  );
}
