import type { StudentModalProps } from '../../types';
import { StyledModal, ModalContent, Backdrop } from './style';

export function StudentModal({ students, degrees, classes, onClose }: StudentModalProps) {

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <StyledModal onKeyDown={handleKeyDown} tabIndex={-1}>
      <Backdrop onClick={onClose} />
      <ModalContent>
        <div className="modal-header">
          <h3>Alunos Relacionados ({students.length})</h3>
          <button 
            className="close-button" 
            onClick={onClose}
            aria-label="Fechar modal"
            type="button"
          >
            ×
          </button>
        </div>
        
        <div className="modal-body">
          {students.length === 0 ? (
            <div className="no-students">
              <p>Nenhum aluno encontrado para essas séries.</p>
            </div>
          ) : (
            <div className="students-grid">
              {students.map(student => (
                <div key={student.id} className="student-item">
                  <strong>{student.name}</strong>
                  <p>RA: {student.ra}</p>
                  <p>
                    {degrees[student.degreeId]?.name || 'Série Desconhecida'} - 
                    Classe {classes[student.classId]?.name || 'Desconhecida'}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </ModalContent>
    </StyledModal>
  );
}