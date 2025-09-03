import styled from "styled-components";

export const StyledForm = styled.form`
  background: var(--card-bg);
  border: 1px solid var(--neutral-300);
  border-radius: 0.75rem;
  padding: 1.5rem;
  box-shadow: 0 0.25rem 0.75rem rgba(0, 0, 0, 0.1);
  

  h3 {
    font-size: 1.375rem;
    font-weight: var(--fw-bold);
    color: var(--text-color);
    margin-bottom: 1.5rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;

    &::before {
      font-size: 1.125rem;
    }
  }

  .form-group {
    margin-bottom: 1.5rem;

    label {
      display: block;
      font-weight: var(--fw-medium);
      color: var(--text-color);
      margin-bottom: 0.5rem;
      font-size: 0.875rem;
    }

    select {
      width: 100%;
      background: var(--button-bg);
      padding: 0.5rem 1rem;
      color: var(--button-text);

      border: 1px solid var(--neutral-300);
      border-radius: 0.5rem;
      font-size: 0.875rem;
      font-weight: var(--fw-regular);
      transition: all 0.3s ease;

      &:focus {
        outline: none;
        border-color: var(--button-hover-text);
      }
      transition: background 0.3s ease, color 0.3s ease;

      &:hover {
        background: var(--button-hover-bg);
        color: var(--button-hover-text);
      }
    }
  }

  .degrees-selection {
    .degree-group {
      margin-bottom: 1rem;
      border: 1px solid var(--neutral-300);
      border-radius: 0.5rem;
      padding: 1rem;
      background: var(--neutral-100);
      transition: all 0.3s ease;

      &:hover {
        border-color: var(--neutral-400);
      }

      .degree-label {
        font-weight: var(--fw-medium);
        color: var(--neutral-1000);
  
        display: flex;
        align-items: center;
        margin-bottom: 0.75rem;
        font-size: 0.875rem;
        cursor: pointer;

        input {
          margin-right: 0.5rem;
          width: 1rem;
          height: 1rem;
          accent-color: var(--neutral-1000);
        }
      }

      .classes-group {
        margin-left: 1.5rem;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(7.5rem, 1fr));
        gap: 0.75rem;

        .class-label {
          font-weight: var(--fw-regular);
          color: var(--neutral-700);
          display: flex;
          align-items: center;
          font-size: 0.8125rem;
          cursor: pointer;
          transition: color 0.3s ease;

          &:hover {
            color: var(--text-color);
          }

          input {
            margin-right: 0.375rem;
            width: 0.875rem;
            height: 0.875rem;
            accent-color: var(--neutral-1000);
          }
        }
      }
    }
  }

  button[type="submit"] {
    background: var(--neutral-900);
    color: var(--neutral-0);
    border: none;
    padding: 1rem 2rem;
    border-radius: 0.5rem;
    font-size: 0.9375rem;
    font-weight: var(--fw-medium);
    cursor: pointer;
    width: 100%;
    transition: all 0.3s ease;

    &:hover:not(:disabled) {
      background: var(--neutral-900);
      transform: translateY(-0.0625rem);
    }

    &:disabled {
      background: var(--neutral-600);
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
    }
  }
`;
