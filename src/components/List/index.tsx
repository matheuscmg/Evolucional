import { useEffect, useState } from "react";
import { api } from "../../services/api";
import { Card } from "../Card";
import { StyledContainer } from "./style";
import type { DegreesClass, ListProps, Student } from "../../types";

export function List({
  filter,
  degrees,
  onUpdateStudent,
  allStudents,
}: ListProps) {
  const [students, setStudents] = useState<Student[]>([]);
  const [classes, setClasses] = useState<DegreesClass>({});

  async function fetchData() {
    try {
      const classesResponse = await api.get("/classes");

      const classesMap = Object.fromEntries(
        classesResponse.data.map((c: { id: number; name: string }) => [c.id, c])
      );

      setClasses(classesMap);

      if (!allStudents) {
        const studentsResponse = await api.get("/students");
        setStudents(studentsResponse.data);
      }
    } catch (error) {
      console.error("Erro ao buscar alunos:", error);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  function handleUpdateLocalStudent(
    id: number,
    updatedStudent: Partial<Student>
  ) {
    const studentsToUpdate = allStudents || students;
    const newList = studentsToUpdate.map((s) =>
      s.id === id ? { ...s, ...updatedStudent } : s
    );

    if (allStudents) {
      onUpdateStudent?.(id, updatedStudent);
    } else {
      setStudents(newList);
    }
  }

  const handleRemoveStudent = async (id: number) => {
    try {
      await api.delete(`/students/${id}`);
      setStudents((prev) => prev.filter((s) => s.id !== id));

      if (allStudents) {
        onUpdateStudent?.(id, {});
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <StyledContainer>
      {(allStudents || students)
        .filter((student) => filter === 0 || student.degreeId === filter)
        .map((student) => (
          <Card
            key={student.id}
            student={student}
            degrees={degrees}
            classes={classes}
            onDelete={handleRemoveStudent}
            onUpdateStudent={handleUpdateLocalStudent}
          />
        ))}
    </StyledContainer>
  );
}
