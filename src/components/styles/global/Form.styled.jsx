//form styled
import styled from "styled-components";

export const Form = styled.form`
  width: 100%;
  padding: 0px 0px 50px 0px;
  // max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 30px; // must be same with label from festivalDateTimePicker.styled
`;

export const Button = styled.button`
  position: relative;
  overflow: hidden; /* so ripple doesn't leak outside */
  background-color: ${(props) => props.theme.global.blue};
  color: #fff;
  font-weight: 600;
  font-size: 15px;
  text-transform: uppercase;
  line-height: 1.75;
  min-width: 64px;
  width: 100%;
  padding: 6px 16px;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  transition: background-color 250ms cubic-bezier(0.4, 0, 0.2, 1),
    box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    background-color: black;
    box-shadow: 0px 3px 1px -2px rgb(0 0 0 / 20%),
      0px 2px 2px 0px rgb(0 0 0 / 14%), 0px 1px 5px 0px rgb(0 0 0 / 12%);
  }

  &:active {
    background-color: black;
  }

  &:disabled {
    background-color: rgba(0, 0, 0, 0.12);
    color: rgba(0, 0, 0, 0.26);
    box-shadow: none;
    cursor: default;
  }

  /* 👇 Ripple effect */
  &::after {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: 0;
    height: 0;
    background: rgba(255, 255, 255, 0.5);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    opacity: 0;
    pointer-events: none;
  }

  &:active::after {
    width: 200%;
    height: 200%;
    opacity: 1;
    transition: width 0.4s ease-out, height 0.4s ease-out, opacity 0.8s ease-out;
  }
`;

//for input
export const Field = styled.div`
  position: relative;
  margin: 0px 0;
`;

export const StyledInput = styled.input`
  width: 100%;
  box-sizing: border-box;
  font-size: 18px;
  padding: 16.5px 14px;
  border-radius: 4px;
  border: 1px solid rgba(0, 0, 0, 0.23); /* keep width constant */
  background: #fff;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:hover {
    border-color: rgba(0, 0, 0, 0.87);
  }

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.global.blue};
    box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.2); /* focus ring */
  }

  &:focus + label,
  &:not(:placeholder-shown) + label {
    transform: translate(12px, -8px) scale(0.75);
    background: #fff;
    padding: 1px 4px;
    color: ${(props) => props.theme.global.blue};
  }

  &:-webkit-autofill + label {
    transform: translate(12px, -8px) scale(0.75);
    background: #fff;
    padding: 0 4px;
  }
`;

export const FloatingLabel = styled.label`
  position: absolute;
  left: 0;
  top: 0;
  pointer-events: none;
  color: rgba(0, 0, 0, 0.6);
  transform: translate(14px, 16px) scale(1);
  transform-origin: left top;
  transition: transform 0.2s ease, color 0.2s ease, background 0.2s ease;
  background: transparent;
  padding: 0 4px;
  @media (max-width: 768px) {
    font-size: 14px;
  }
`;
