import type { FilterProps } from "../../types";
import { StyledHeader } from "./style";

export function Filter({ onFilterChange, filter, degrees }: FilterProps) {
  return (
    <StyledHeader>
      <h2>Lista de Alunos</h2>
      <div className="content">
        <select
          onChange={(e) => onFilterChange(Number(e.target.value))}
          value={filter}
        >
          <option value={0}>Todos alunos</option>
          {Object.values(degrees).map((degree) => (
            <option key={degree.id} value={degree.id}>
              {degree.name}
            </option>
          ))}
        </select>
      </div>
    </StyledHeader>
  );
}
