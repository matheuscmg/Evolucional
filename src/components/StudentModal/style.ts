import styled from 'styled-components';

export const StyledModal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Backdrop = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(0.125rem);
  
`;

export const ModalContent = styled.div`
  position: relative;
  background: var(--neutral-0);
  border-radius: 0.75rem;
  max-width: 50rem;
  max-height: 80vh;
  width: 90%;
  overflow: hidden;
  box-shadow: 0 1.25rem 3.125rem rgba(0, 0, 0, 0.3);
  z-index: 1001;
  border: 1px solid var(--neutral-300);
  
  .modal-header {
    padding: 1.5rem;
    border-bottom: 1px solid var(--neutral-300);
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: var(--background-header);
    
    h3 {
      margin: 0;
      font-size: 1.375rem;
      font-weight: var(--fw-bold);
      color: var(--text-color);
    }
    
    .close-button {
      background: none;
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
      color: var(--neutral-600);
      padding: 0;
      width: 2rem;
      height: 2rem;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 0.25rem;
      transition: all 0.3s ease;
      
      &:hover {
        color: var(--text-color);
        background: var(--neutral-200);
      }
    }
  }
  
  .modal-body {
    padding: 1.5rem;
    max-height: 60vh;
    overflow-y: auto;
    
    &::-webkit-scrollbar {
      width: 0.375rem;
    }
    
    &::-webkit-scrollbar-track {
      background: var(--neutral-200);
      border-radius: 0.1875rem;
    }
    
    &::-webkit-scrollbar-thumb {
      background: var(--neutral-600);
      border-radius: 0.1875rem;
      
      &:hover {
        background: var(--neutral-700);
      }
    }
    
    .students-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(18.75rem, 1fr));
      gap: 1rem;
      
      .student-item {
        border: 1px solid var(--neutral-300);
        border-radius: 0.5rem;
        padding: 1rem;
        background: var(--neutral-100);
        transition: all 0.3s ease;
        
        &:hover {
          transform: translateY(-0.0625rem);
          box-shadow: 0 0.25rem 0.5rem rgba(0, 0, 0, 0.1);
        }
        
        strong {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: bold;
          font-size: 0.9375rem;
          color: var(--neutral-1000);
        }
        
        p {
          margin: 0.25rem 0;
          font-size: 0.8125rem;
          color: var(--neutral-700);
          font-weight: var(--fw-regular);
        }
      }
    }
    
    .no-students {
      text-align: center;
      padding: 2rem;
      color: var(--neutral-600);
      font-size: 1rem;
      font-weight: var(--fw-medium);
    }
  }
`;