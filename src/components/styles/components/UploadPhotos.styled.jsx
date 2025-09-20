import styled from "styled-components";

export const Contain = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  color: ${(props) => props.theme.global.color};
  background: ${(props) => props.theme.global.dark};
  border: 2px dashed ${(props) => props.theme.global.borderColor};
  border-radius: 13px;
  width: auto;
  height: 200px;
  margin-top: 2.5em;
`;

export const Input = styled.input`
  display: none;
`;

export const Browse = styled.span`
  opacity: 0.7;
  font-size: 18px;
  text-decoration: underline;
`;

export const ProgressWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
`;

export const StyledProgress = styled.progress`
  appearance: none;
  -webkit-appearance: none;
  width: 100%;
  height: 15px;

  /* The "track" of the progress bar (the empty part) */
  &::-webkit-progress-bar {
    background-color: #eee;
    border-radius: 10px;
  }

  /* The actual filled portion of the bar (WebKit/Blink) */
  &::-webkit-progress-value {
    background-color: ${({ theme }) => theme.global.color};
    border-radius: 10px;
  }

  /* Firefox uses ::-moz-progress-bar for the filled portion */
  &::-moz-progress-bar {
    background-color: ${({ theme }) => theme.global.color};
    border-radius: 10px;
  }
`;
