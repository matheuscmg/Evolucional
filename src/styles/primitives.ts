import { css } from "styled-components";

export const card = css`
  background: var(--card-bg);
  border: 1px solid var(--neutral-300);
  border-radius: 0.75rem;
  box-shadow: 0 0.25rem 0.75rem rgba(0,0,0,0.1);
`;

export const sectionTitle = css`
  font-size: 1.5rem;
  font-weight: var(--fw-bold);
  color: var(--text-color);
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: .5rem;
`;

export const control = css`
  padding: 0.5rem 1rem;
  border: 1px solid var(--button-border);
  border-radius: 0.5rem;
  background: var(--card-bg);
  color: var(--text-color);
  font-size: .875rem;
  transition: border-color .2s ease, box-shadow .2s ease;

  &:focus {
    outline: none;
    border-color: var(--red-500);
    box-shadow: 0 0 0 0.1875rem rgba(244,63,94,0.2);
  }
`;

export const buttonPrimary = css`
  background: var(--red-500);
  color: var(--neutral-0);
  border: none;
  padding: .875rem 1.5rem;
  border-radius: .5rem;
  font-size: .9375rem;
  font-weight: var(--fw-medium);
  cursor: pointer;
  transition: background .2s ease, transform .15s ease, box-shadow .2s ease;

  &:hover:not(:disabled){
    background: var(--red-700);
    transform: translateY(-1px);
    box-shadow: 0 0.25rem 0.75rem rgba(244,63,94,0.3);
  }
  &:disabled{
    background: var(--neutral-600);
    cursor: not-allowed;
  }
`;