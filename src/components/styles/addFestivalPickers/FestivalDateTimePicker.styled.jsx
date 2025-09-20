import styled from "styled-components";

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0px;
  width: 100%;
`;

export const Label = styled.label`
  font-size: 0.9rem;
  font-weight: 500;
  margin-top: 30px; // must be the same with the gap from form :form.styled
  margin-bottom: 5px;
  color: ${({ theme }) => theme.text || "#333"};
`;

export const InputWrapper = styled.div`
  position: relative;
  display: flex;
  cursor: pointer;
  align-items: center;
  border: 1px solid ${({ theme }) => theme.border || "#ccc"};
  border-radius: 4px;
  padding: 16.5px 14px;
  background-color: ${({ theme }) => theme.inputBg || "#fff"};
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &:focus-within {
    border-color: ${({ theme }) => theme.global.blue || "#1976d2"};
    box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.2);
  }

  .react-date-picker,
  .react-time-picker {
    flex: 1;
    border: none;
    background: transparent;
    font-size: 1rem;
  }

  .react-date-picker__wrapper,
  .react-time-picker__wrapper {
    border: none;
    box-shadow: none;
    padding: 0;
  }
`;

export const CalendarIcon = styled.div`
  margin-right: 0.5rem;
  color: ${({ theme }) => theme.global.blue || "#1976d2"};
  font-size: 1.2rem;
  display: flex;
  align-items: center;
`;

export const DateText = styled.span`
  flex: 1;
  font-size: 1rem;
  color: ${({ $hasValue, theme }) =>
    $hasValue ? theme.text || "#000" : theme.muted || "#888"};
`;

export const HiddenInput = styled.input`
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
`;

export const ClearButton = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.muted || "#888"};
  font-size: 1rem;
  cursor: pointer;
  margin-left: 0.5rem;
  display: flex;
  align-items: center;

  &:hover {
    color: ${({ theme }) => theme.danger || "red"};
  }
`;
