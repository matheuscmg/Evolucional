import styled from "styled-components";

export const StyledCard = styled.div`
  display: flex;
  flex-direction: column;
  background: var(--card-bg);
  color: var(--text-color);
  border: 1px solid var(--neutral-300);
  border-radius: 0.75rem;
  padding: 1rem;
  max-width: 24rem;
  box-shadow: 0 0.25rem 0.75rem rgba(0, 0, 0, 0.06);
  gap: 0.75rem;
  transition: all 0.3s ease;
  &:hover {
    transform: translateY(-0.0625rem);
  }
  .header {
    display: flex;
    align-items: center;
  }

  .content {
    width: 100%;
    margin-left: 0;
    display: flex;
    flex-direction: column;
    gap: 0.375rem;
  }

  .content strong {
    display: block;
    color: var(--neutral-800);
    font-size: 1.05rem;
    font-weight: var(--fw-medium);
    margin: 0;
    line-height: 1.2;
  }

  .content p {
    margin: 0;
    font-size: 0.9rem;
    line-height: 1.35;
    color: var(--neutral-600);
    font-weight: 400;
  }

  .content select {
    padding: 0.375rem 0.5rem;
    border: 1px solid var(--neutral-300);
    border-radius: 0.5rem;
    font-size: 0.95rem;
    font-weight: 500;
    width: 100%;
    background: var(--card-bg);
    color: var(--text-color);
    margin: 0;
    outline: none;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;

    &:focus {
      border-color: var(--red-500);
      box-shadow: 0 0 0 0.1875rem rgba(244, 63, 94, 0.2);
    }
  }

  .remove-section {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
  }
  .remove-section input {
    padding: 0.225rem 0.7rem;
    font-size: 0.95rem;
    border-radius: 0.3rem;
    border: 1px solid #33333385;
    font-weight: var(--fw-medium);
  }

  .remove-section button {
    font-size: 1.1rem;
    color: var(--red-400);
    background: transparent;
    padding: 4px;
    border: none;
    line-height: 1;
  }

  .done-edit {
    display: flex;
    justify-content: flex-end;
    margin-top: 0.25rem; 
  }

  .done-edit button {
    background: var(--neutral-900);
    color: var(--neutral-0);
    border: 1px solid var(--button-border);
    padding: 0.375rem 0.875rem;
    border-radius: 0.5rem;
    font-weight: var(--fw-medium);
    transition: background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;

    &:hover {
      background: var(--neutral-800);
      box-shadow: 0 0.25rem 0.5rem rgba(0, 0, 0, 0.12);
    }
  }
`;
