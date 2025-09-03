import styled from "styled-components";

export const StyledContainer = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  padding: 1rem;
  margin-top: 2rem;
  max-height: 70vh;
  overflow-y: auto;
  overflow-x: hidden;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: #f1f5f9;
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 3px;

    &:hover {
      background: #94a3b8;
    }
  }

  @media (max-width: 1280px) {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    max-height: 75vh;
  }

  @media (max-height: 800px) {
    max-height: 60vh;
  }
`;
