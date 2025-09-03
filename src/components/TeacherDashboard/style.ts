import styled from 'styled-components';

export const StyledContainer = styled.div`
  padding: 1.5rem;
  max-width: 87.5rem;
  margin: 0 auto;
  min-height: 100vh;
  font-family: var(--font-family-base);
  
  .header {
    margin-bottom: 2rem;
   
    
    h1 {
      font-size: 2.5rem;
      font-weight: var(--fw-bold);
      background-color: var(--neutral-900);
      text-align: center;
      margin-bottom: 1.5rem;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    
    .filters {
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
  }
  
  .content {
    display: grid;
    grid-template-columns: 1fr 25rem;
    gap: 2rem;
    align-items: start;
    
    @media (max-width: 64rem) {
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }
    
    .relationships-section {
      h2 {
        font-size: 1.5rem;
        font-weight: var(--fw-bold);
        color: var(--text-color);
        margin-bottom: 1.5rem;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        
        &::before {
          
          font-size: 1.25rem;
        }
      }
      
      .relationships-grid {
        display: grid;
        gap: 1rem;
      }
    }
    
    .form-section {
      position: sticky;
      top: 1.5rem;
      height: fit-content;
    }
  }
  
  .empty-state {
    text-align: center;
    padding: 3rem 1.5rem;
    color: var(--neutral-600);
    
    .empty-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
    }
    
    h3 {
      font-size: 1.25rem;
      font-weight: var(--fw-medium);
      margin-bottom: 0.5rem;
      color: var(--text-color);
    }
    
    p {
      font-size: 0.875rem;
      margin: 0;
    }
  }
`;