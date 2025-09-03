import styled from "styled-components";

export const StyledCard = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;

  background: var(--card-bg);
  border: 1px solid var(--neutral-300);
  border-radius: 0.5rem;
  padding: 1.5rem;
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.1);
  margin-bottom: 1rem;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 0.25rem 0.75rem rgba(0, 0, 0, 0.15);
    transform: translateY(-0.125rem);
  }

  .header {
    border-bottom: 1px solid var(--neutral-200);
    padding-bottom: 0.75rem;
    margin-bottom: 0.75rem;

    h3 {
      font-size: 1.25rem;
      font-weight: var(--fw-bold);
      color: var(--text-color);
      margin: 0 0 0.5rem 0;
      text-align: center;
    }

    .matter {
      color: var(--neutral-600);
      font-style: italic;
      font-size: 0.875rem;
      margin: 0;
      text-align: center;
    }
  }

  .content {
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    text-align: start;

    .degrees {
      flex: 1 1 auto;
      width: 90%;
      display: grid;
      gap: 0.5rem;
    }

    .degree-item {
      width: 100%;
      margin-bottom: 0;
      padding: 0.75rem;
      background: var(--neutral-100);
      border-radius: 0.375rem;
      border: 1px solid var(--neutral-200);

      .degree-name {
        font-weight: var(--fw-medium);
        color: var(--red-500);
        display: block;
        margin-bottom: 0.375rem;
        font-size: 0.875rem;
      }

      .classes {
        font-size: 0.8125rem;
        color: var(--neutral-700);

        strong {
          margin-right: 0.5rem;
          font-weight: var(--fw-medium);
        }

        .class-name {
          background: var(--neutral-300);
          padding: 0.125rem 0.375rem;
          border-radius: 0.1875rem;
          margin-right: 0.25rem;
          font-size: 0.75rem;
          font-weight: var(--fw-medium);
          display: inline-block;
        }
      }
    }
  }

  .actions {
    margin-top: 1rem;
    text-align: center;

    button {
      background: var(--neutral-900);
      color: var(--neutral-0);
      border: 1px solid var(--button-border);
      padding: 0.75rem 1.5rem;
      border-radius: 0.375rem;
      cursor: pointer;
      font-size: 0.875rem;
      font-weight: var(--fw-medium);
      transition: all 0.3s ease;

      &:hover {
        background: var(--neutral-900);
        color: var(--neutral-0);
        transform: translateY(-0.0625rem);
        box-shadow: 0 0.25rem 0.5rem rgba(0, 0, 0, 0.15);
      }
    }
  }
`;
