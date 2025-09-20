import styled from "styled-components";

export const Wrapper = styled.div`
  width: 100%;
`;

export const Label = styled.label`
  display: block;
  font-size: 0.9rem;
  font-weight: 500;
  margin-bottom: 5px;
  color: ${({ theme }) => theme.text || "#333"};
`;

export const PreviewWrapper = styled.div`
  position: relative;
  display: inline-block;
  width: 100%;
`;

export const PreviewImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: contain;
  border-radius: 8px;
  border: 1px solid black;
`;

export const RemoveButton = styled.button`
  position: absolute;
  top: 5px;
  right: 5px;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  border: none;
  border-radius: 50%;
  padding: 5px;
  cursor: pointer;

  &:hover {
    background: rgba(0, 0, 0, 0.8);
  }

  svg {
    pointer-events: none;
  }
`;

export const UploadButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 200px;
  width: 100%;
  border: 2px dashed #aaa;
  border-radius: 8px;
  cursor: pointer;
  background: transparent;
  color: #555;
  font-size: 0.9rem;

  svg {
    margin-right: 8px;
  }

  &:hover {
    border-color: #666;
    color: #222;
  }
`;
