import styled from "styled-components";

export const FooterDiv = styled.footer`
  border-top: 1px solid ${(props) => props.theme.global.borderColor};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${(props) => props.theme.global.color};
  background: ${(props) => props.theme.global.gray};
`;
