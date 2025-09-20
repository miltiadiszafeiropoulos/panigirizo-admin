import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  min-height: 100vh;
`;

export const Div = styled.div`
  display: flex;
  width: 100%;
  flex-direction: column;
  flex-grow: 1; /* Ensure Div grows to take available space */
  height: 100vh;
  overflow-y: auto; /* Enable vertical scrolling */
  background: ${(props) => props.theme.global.white};
  @media (max-width: 768px) {
    padding-top: 5.3rem; // same with min-height
    height: auto;
    overflow-y: none; /* Enable vertical scrolling */
  }
`;

export const Main = styled.main`
  background: ${(props) => props.theme.global.gray};
  color: ${(props) => props.theme.global.black};
  padding: 1rem 1rem 2rem 1rem;
  flex-grow: 1; /* Allow the main section to grow and fill available space */
  max-width: 1540px;
`;

export const DivTitlos = styled.div`
  display: flex;
  gap: 25px;
  align-items: center;
  margin-bottom: 30px;
`;

export const Back = styled.button`
  display: inline-flex;
  border: 0;
  border-radius: 9999px;
  align-items: center;
  justify-content: center;
  height: 40px;
  width: 40px;
  font-size: 1.4rem;
  font-weight: 700;
  background: ${(props) => props.theme.global.blue};
  color: ${(props) => props.theme.global.black};
  cursor: pointer;
  aspect-ratio: 1 / 1;
  &:hover {
    opacity: 0.9;
  }
`;