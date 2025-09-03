import { useEffect, useState } from "react";
import { StyledCard } from "./style";
import type { CardProps } from "../../types";
import { api } from "../../services/api";
import { FaCheck, FaRegEdit, FaRegTrashAlt } from "react-icons/fa";

export function Card({
  student,
  degrees,
  classes,
  onDelete,
  onUpdateStudent,
}: CardProps) {
  const [studentName, setStudentName] = useState(student.name);
  const [selectedDegree, setSelectedDegree] = useState(student.degreeId);
  const [selectedClass, setSelectedClass] = useState(student.classId);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setStudentName(student.name);
    setSelectedDegree(student.degreeId);
    setSelectedClass(student.classId);
  }, [student]);

  async function handleUpdateStudent() {
    try {
      const response = await api.patch(`/students/${student.id}`, {
        name: studentName,
        classId: selectedClass,
        degreeId: selectedDegree,
      });
      onUpdateStudent?.(student.id, response.data);
      setIsEditing(false);
    } catch (error) {
      console.error("Erro ao atualizar aluno:", error);
    }
  }

  return (
    <StyledCard>
      <div className="header">
        <div className="content">
          <div className="remove-section">
            {isEditing ? (
              <input
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
              />
            ) : (
              <strong>{student.name}</strong>
            )}
            <button title="excluir" onClick={() => onDelete(student.id)}>
              <FaRegTrashAlt />
            </button>
          </div>
          <p>RA: {student.ra}</p>

          {isEditing ? (
            <>
              <select
                value={selectedDegree}
                onChange={(e) => setSelectedDegree(Number(e.target.value))}
              >
                {Object.values(degrees).map((deg) => (
                  <option key={deg.id} value={deg.id}>
                    {deg.name}
                  </option>
                ))}
              </select>

              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(Number(e.target.value))}
              >
                {Object.values(classes).map((cls) => (
                  <option key={cls.id} value={cls.id}>
                    {cls.name}
                  </option>
                ))}
              </select>
            </>
          ) : (
            <p>
              Turma: {classes[selectedClass]?.name || "Sem Turma"} | Série:{" "}
              {degrees[selectedDegree]?.name || "Desconhecido"}
            </p>
          )}
        </div>
      </div>

      <div className="done-edit">
        <button
          onClick={() => {
            if (isEditing) {
              handleUpdateStudent();
            } else {
              setIsEditing(true);
            }
          }}
        >
          {isEditing ? (
            <FaCheck title="Confirmar" />
          ) : (
            <FaRegEdit title="Editar" />
          )}
        </button>
      </div>
    </StyledCard>
  );
}
