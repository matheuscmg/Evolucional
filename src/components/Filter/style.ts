import styled from "styled-components";

export const StyledHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin: 1.125rem 0 1.125rem 0;
  width: 100%;
  margin: 1.125rem 0;

  h2 {
    font-size: 1.5rem;
    font-weight: var(--fw-bold);
    color: var(--text-color);
    margin-bottom: 1.5rem;
    display: flex;
    align-items: center;

    &::before {
      font-size: 1.25rem;
    }
  }

  .content {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
      
      select {
        padding: 0.75rem 1rem;
        border: 1px solid var(--neutral-300);
        border-radius: 0.5rem;
        font-size: 0.875rem;
        background: var(--card-bg);
        color: var(--text-color);
        min-width: 12.5rem;
        font-weight: var(--fw-regular);
        transition: all 0.3s ease;
        
        &:focus {
          outline: none;
          border-color: var(--neutral-1000);
        }
      }
    
  }

  .content button:not(:last-child) {
    margin-right: 1rem;
  }

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;
