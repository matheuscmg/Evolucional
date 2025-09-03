import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type {DegreesClass, Student } from "../../types";
import { StyledChart } from "./style";

interface StudentChartProps {
  students: Student[];
  degrees: DegreesClass;
}

export function StudentChart({ students, degrees }: StudentChartProps) {
  const data = Object.values(degrees).map((degree) => {
    const count = students.filter(
      (student) => Number(student.degreeId) === Number(degree.id)
    ).length;

    return {
      name:
        degree.name.length > 15
          ? degree.name.substring(0, 15) + "..."
          : degree.name,
      value: count,
    };
  });

  return (
    <StyledChart>
      <h3>Distribuição de Alunos por Série</h3>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="name"
            angle={-45}
            textAnchor="end"
            height={80}
            fontSize={12}
          />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#007bff" />
        </BarChart>
      </ResponsiveContainer>
    </StyledChart>
  );
}
