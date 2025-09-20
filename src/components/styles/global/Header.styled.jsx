import styled from "styled-components";
import { RiMenu2Line } from "react-icons/ri";

export const HeaderTag = styled.header`
  position: sticky;
  min-height: 5.3rem;
  top: 0px;
  left: 0px;
  padding: 10px 0px;
  right: 0px;
  background: ${(props) => props.theme.global.blue};
  box-shadow: 0 0.9375rem 1.875rem 0 rgba(0, 0, 0, 0.02);
  border-bottom: 1px solid ${(props) => props.theme.global.blue};
  align-items: center;
  display: flex;
  box-sizing: border-box; /* Ensures padding is included in the height */
  z-index: 9;
  @media (max-width: 768px) {
    position: fixed;
  }
`;
export const MenuRightIcon = styled(RiMenu2Line)`
  cursor: pointer;
  transition: all 0.3s;
  font-size: 23px;
  padding-left: 1rem;
  padding: 10px;
  color: ${(props) => props.theme.global.white};
  @media (min-width: 769px) {
    display: none;
  }
  &:hover {
    background: rgba(255, 255, 255, 0.08);
    border-radius: 9999px;
  }
`;

export const DivSticky = styled.div`
  /* Common styles for both DivSticky and DivNotSticky */
  position: sticky;
  width: 100%;
  max-width: 1540px;
  height: 2rem;
  margin-block-end: 0px;
  color: ${(props) => props.theme.global.black};
  transition: background-color 350ms linear, box-shadow 350ms linear; /* Add a transition for both background-color and box-shadow */
  z-index: 2;
  justify-content: flex-end;
  @media (min-width: 801px) {
    display: flex;
    align-items: center;
    padding: 1rem 1rem 1rem 0.75rem;
  }
  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 1em;
    height: 3.2rem;
  }
`;
export const Head = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  @media (max-width: 800px) {
    justify-content: space-between;
  }
`;
