import { useEffect, useState } from "react";
import { TeacherCard } from "../TeacherCard";
import { RelationshipForm } from "../RelationshipForm";
import { StudentModal } from "../StudentModal";
import { StyledContainer } from "./style";
import type { 
  DegreesClass, 
  ClassesRecord, 
  TeachersRecord, 
  MattersRecord, 
  Relationship,
  Student 
} from "../../types";
import { api } from "../../services/api";

export function TeacherDashboard() {
  const [degrees, setDegrees] = useState<DegreesClass>({});
  const [classes, setClasses] = useState<ClassesRecord>({});
  const [teachers, setTeachers] = useState<TeachersRecord>({});
  const [matters, setMatters] = useState<MattersRecord>({});
  const [relationships, setRelationships] = useState<Relationship[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [filteredRelationships, setFilteredRelationships] = useState<Relationship[]>([]);
  const [degreeFilter, setDegreeFilter] = useState<number>(0);
  const [classFilter, setClassFilter] = useState<number>(0);
  const [showModal, setShowModal] = useState(false);
  const [modalStudents, setModalStudents] = useState<Student[]>([]);

  async function fetchData() {
    try {
      const [degreesRes, classesRes, teachersRes, mattersRes, relationshipsRes, studentsRes] = 
        await Promise.all([
          api.get("/degrees"),
          api.get("/classes"),
          api.get("/teachers"),
          api.get("/matters"),
          api.get("/relationships"),
          api.get("/students")
        ]);

      const degreesMap = Object.fromEntries(degreesRes.data.map((d: any) => [d.id, d]));
      const classesMap = Object.fromEntries(classesRes.data.map((c: any) => [c.id, c]));
      const teachersMap = Object.fromEntries(teachersRes.data.map((t: any) => [t.id, t]));
      const mattersMap = Object.fromEntries(mattersRes.data.map((m: any) => [m.id, m]));

      setDegrees(degreesMap);
      setClasses(classesMap);
      setTeachers(teachersMap);
      setMatters(mattersMap);
      setRelationships(relationshipsRes.data);
      setStudents(studentsRes.data);
    } catch (error) {
      console.error("Erro ao buscar dados:", error);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    let filtered = relationships;

    if (degreeFilter !== 0) {
      filtered = filtered.filter(rel => 
        rel.degrees.some(deg => deg.degreeId === degreeFilter)
      );
    }

    if (classFilter !== 0) {
      filtered = filtered.filter(rel =>
        rel.degrees.some(deg => 
          deg.classes.some(cls => cls.classId === classFilter)
        )
      );
    }

    setFilteredRelationships(filtered);
  }, [relationships, degreeFilter, classFilter]);

  const handleShowStudents = (degreeIds: number[]) => {
    const relatedStudents = students.filter(student => 
      degreeIds.includes(student.degreeId)
    );
    setModalStudents(relatedStudents);
    setShowModal(true);
  };

  const handleFormSuccess = () => {
    fetchData(); 
  };

  return (
    <StyledContainer>
      <div className="header">
        <h1>Gestão de Professores</h1>
        
        <div className="filters">
          <select 
            value={degreeFilter} 
            onChange={(e) => setDegreeFilter(Number(e.target.value))}
          >
            <option value={0}>Todas as Séries</option>
            {Object.values(degrees).map(degree => (
              <option key={degree.id} value={degree.id}>
                {degree.name}
              </option>
            ))}
          </select>

          <select 
            value={classFilter} 
            onChange={(e) => setClassFilter(Number(e.target.value))}
          >
            <option value={0}>Todas as Classes</option>
            {Object.values(classes).map(cls => (
              <option key={cls.id} value={cls.id}>
                Classe {cls.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="content">
        <div className="relationships-section">
          <h2>Relacionamentos Professor-Matéria</h2>
          {filteredRelationships.map(relationship => (
            <TeacherCard
              key={relationship.id}
              relationship={relationship}
              teachers={teachers}
              matters={matters}
              degrees={degrees}
              classes={classes}
              onShowStudents={handleShowStudents}
            />
          ))}
        </div>

        <div className="form-section">
          <RelationshipForm
            teachers={teachers}
            matters={matters}
            degrees={degrees}
            classes={classes}
            onSuccess={handleFormSuccess}
          />
        </div>
      </div>

      {showModal && (
        <StudentModal
          students={modalStudents}
          degrees={degrees}
          classes={classes}
          onClose={() => setShowModal(false)}
        />
      )}
    </StyledContainer>
  );
}