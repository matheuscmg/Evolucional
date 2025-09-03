import { StyledCard } from "./style";
import type { TeacherCardProps } from "../../types";

export function TeacherCard({
  relationship,
  teachers,
  matters,
  degrees,
  classes,
  onShowStudents,
}: TeacherCardProps) {
  const teacher = teachers[relationship.teacherId];
  const matter = matters[relationship.matterId];

  const handleShowStudents = () => {
    const degreeIds = relationship.degrees.map((d) => d.degreeId);
    onShowStudents(degreeIds);
  };

  return (
    <StyledCard>
      <div className="header">
        <h3>{teacher?.name || "Professor Desconhecido"}</h3>
        <p className="matter">
          Matéria: {matter?.name || "Matéria Desconhecida"}
        </p>
      </div>

      <div className="content">
        <div className="degrees">
          <h4>Séries:</h4>
          {relationship.degrees.map((degree, index) => (
            <div key={index} className="degree-item">
              <span className="degree-name">
                {degrees[degree.degreeId]?.name || "Série Desconhecida"}
              </span>
              <div className="classes">
                <strong>Classes:</strong>
                {degree.classes.map((cls, clsIndex) => (
                  <span key={clsIndex} className="class-name">
                    {classes[cls.classId ?? -1]?.name || "Classe Desconhecida"}{" "}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="actions">
        <button onClick={handleShowStudents}>Ver Alunos Relacionados</button>
      </div>
    </StyledCard>
  );
}
