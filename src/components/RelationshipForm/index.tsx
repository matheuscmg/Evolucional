import { useState } from 'react';
import { api } from '../../services/api';
import type { DegreesClass, ClassesRecord, TeachersRecord, MattersRecord } from '../../types';
import { StyledForm } from './style';

interface RelationshipFormProps {
  teachers: TeachersRecord;
  matters: MattersRecord;
  degrees: DegreesClass;
  classes: ClassesRecord;
  onSuccess: () => void;
}

export function RelationshipForm({
  teachers,
  matters,
  degrees,
  classes,
  onSuccess
}: RelationshipFormProps) {
  const [teacherId, setTeacherId] = useState('');
  const [matterId, setMatterId] = useState('');
  const [selectedDegrees, setSelectedDegrees] = useState<{[key: number]: number[]}>({});
  const [loading, setLoading] = useState(false);

  const handleDegreeChange = (degreeId: number, checked: boolean) => {
    if (checked) {
      setSelectedDegrees(prev => ({ ...prev, [degreeId]: [] }));
    } else {
      setSelectedDegrees(prev => {
        const { [degreeId]: removed, ...rest } = prev;
        return rest;
      });
    }
  };

  const handleClassChange = (degreeId: number, classId: number, checked: boolean) => {
    setSelectedDegrees(prev => ({
      ...prev,
      [degreeId]: checked 
        ? [...(prev[degreeId] || []), classId]
        : (prev[degreeId] || []).filter(id => id !== classId)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!teacherId || !matterId || Object.keys(selectedDegrees).length === 0) {
      alert('Preencha todos os campos obrigatórios');
      return;
    }

    setLoading(true);
    try {
      const degreeData = Object.entries(selectedDegrees).map(([degreeId, classIds]) => ({
        degreeId: Number(degreeId),
        classes: classIds.map(classId => ({ classId }))
      }));

      await api.post('/relationships', {
        teacherId: Number(teacherId),
        matterId: Number(matterId),
        degrees: degreeData
      });
      setTeacherId('');
      setMatterId('');
      setSelectedDegrees({});
      onSuccess();
    } catch (error) {
      console.error('Erro ao criar relationship:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <StyledForm onSubmit={handleSubmit}>
      <h3>Novo Relacionamento Professor-Matéria</h3>
      
      <div className="form-group">
        <label>Professor:</label>
        <select value={teacherId} onChange={(e) => setTeacherId(e.target.value)} required>
          <option value="">Selecione um professor</option>
          {Object.values(teachers).map(teacher => (
            <option key={teacher.id} value={teacher.id}>
              {teacher.name}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Matéria:</label>
        <select value={matterId} onChange={(e) => setMatterId(e.target.value)} required>
          <option value="">Selecione uma matéria</option>
          {Object.values(matters).map(matter => (
            <option key={matter.id} value={matter.id}>
              {matter.name}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Séries e Classes:</label>
        <div className="degrees-selection">
          {Object.values(degrees).map(degree => (
            <div key={degree.id} className="degree-group">
              <label className="degree-label">
                <input
                  type="checkbox"
                  checked={degree.id in selectedDegrees}
                  onChange={(e) => handleDegreeChange(degree.id, e.target.checked)}
                />
                {degree.name}
              </label>
              
              {degree.id in selectedDegrees && (
                <div className="classes-group">
                  {Object.values(classes).map(cls => (
                    <label key={cls.id} className="class-label">
                      <input
                        type="checkbox"
                        checked={selectedDegrees[degree.id]?.includes(cls.id) || false}
                        onChange={(e) => handleClassChange(degree.id, cls.id, e.target.checked)}
                      />
                      Classe {cls.name}
                    </label>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <button type="submit" disabled={loading}>
        {loading ? 'Salvando...' : 'Criar Relacionamento'}
      </button>
    </StyledForm>
  );
}