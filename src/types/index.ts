export interface Student {
  id: number;
  name: string;
  ra: number;
  degreeId: number;
  classId: number;
}

export interface Degree {
  id: number;
  name: string;
}

export interface Class {
  id: number;
  name: string;
}

export interface DegreesClass {
  [key: number]: Degree;
}

export interface ClassesRecord {
  [key: number]: Class;
}

export interface CardProps {
  student: Student;
  onDelete: (id: number) => void;
  degrees: DegreesClass;
  classes: ClassesRecord;
  onUpdateStudent?: (id: number, updatedStudent: Partial<Student>) => void;
  isBeingRemoved?: boolean;
}

export interface StudentModalProps {
  students: Student[];
  degrees: DegreesClass;
  classes: ClassesRecord;
  onClose: () => void;
}

export interface Teacher {
  id: number;
  name: string;
}

export interface Matter {
  id: number;
  name: string;
}

export interface TeachersRecord {
  [key: number]: Teacher;
}

export interface MattersRecord {
  [key: number]: Matter;
}

export interface RelationshipDegree {
  degreeId: number;
  classes: Array<{
    classId?: number;
    classPosition?: number;
  }>;
}

export interface Relationship {
  id: string;
  teacherId: number;
  matterId: number;
  degrees: RelationshipDegree[];
}

export interface TeacherCardProps {
  relationship: Relationship;
  teachers: TeachersRecord;
  matters: MattersRecord;
  degrees: DegreesClass;
  classes: ClassesRecord;
  onShowStudents: (degreeIds: number[]) => void;
}

export interface FilterProps {
  filter: number;
  degrees: DegreesClass;
  onUpdateStudent?: (id: number, updatedStudent?: Partial<Student>) => void;
  allStudents?: Student[];
  onRollback?: (student: Student) => void;
  onFilterChange: React.Dispatch<React.SetStateAction<number>>;
}

export interface ListProps {
  filter: number;
  degrees: DegreesClass;
  allStudents: Student[];
  onUpdateStudent: (id: number, updatedStudent?: Partial<Student>) => void;
}