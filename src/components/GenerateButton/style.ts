import styled from 'styled-components';

export const StyledButton = styled.button`

  background: #28a745;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  margin: 20px 0;
  transition: background 0.3s ease;
  
  &:hover:not(:disabled) {
    background: #218838;
  }
  
  &:disabled {
    background: #6c757d;
    cursor: not-allowed;
  }
`;