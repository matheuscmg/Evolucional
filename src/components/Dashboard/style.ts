import styled from "styled-components";

export const StyledContainer = styled.div`
  padding: 1.5rem;
  max-width: 87.5rem;
  margin: 0 auto;
  min-height: 100vh;
  font-family: var(--font-family-base);

  .header-row {
    margin-bottom: 2rem;

    h1 {
      font-size: 2.5rem;
      font-weight: var(--fw-bold);
      text-align: center;
      margin-bottom: 1.5rem;
      color: var(--neutral-900);
    }
  }

  .content {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;
