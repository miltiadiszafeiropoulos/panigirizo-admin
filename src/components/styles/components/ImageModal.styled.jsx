import styled, { keyframes } from "styled-components";

export const StyledModal = styled.div`
  position: fixed;
  width: 100vw;
  inset: 0;
  display: flex;
  align-items: end;
  justify-content: center;
  z-index: 99999;
  background-color: rgba(0, 0, 0, 0.5);
  @media (max-width: 800px) {
    align-items: flex-end;
  }
`;

export const InsideModal = styled.div`
  position: relative;
  display: flex;
  flex-direction: column; /* stack content vertically */
  box-shadow: rgba(0, 0, 0, 0.06) 0px 0px 1rem 0px, rgba(0, 0, 0, 0.12) 0px 1rem 1rem 0px;
  border-radius: 23px;
  background-color: white;
  max-width: min(32.5rem, 90vw);
  min-height: min(40rem, calc(100vh - 24px));
  padding: 20px;
  text-align: left;
  width: 100%;
  overflow-y: auto;
  justify-content: flex-start;
  height: 90%;
  margin-bottom: 10px;
  -webkit-overflow-scrolling: touch;   /* ← this forces iOS to use its native momentum scroller */

  @media (max-width: 1024px) {
    max-height: 96vh;
    height: 70%;
    min-height: 50vh;
    margin-bottom: 0px;
  }

  @media (max-width: 768px) {
    max-width: 100%;
    width: 100%;
    border-radius: 23px 23px 0 0;
    clip-path: inset(0 round 23px 23px 0 0);
    height: calc(100% - 60px);
    margin-bottom: 0px;

    /* 👇 invisible 1-px extender — not in the flex flow */
    &::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: -1px;        /* sits just below the box */
      height: 1px;         /* enough to make WebKit think it can scroll */
      pointer-events: none;
    }
  }

`;





export const CloseButton = styled.button`
  position: absolute;
  top: 10px;
  right: 10px;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.8rem;
  color: ${({ theme }) => theme.text || "#333"};
`;

export const Title = styled.h1`
  text-align: center;
  color: ${({ theme }) => theme.global?.color || "#333"};
  margin: 0 0 1rem;
  font-size: 1.5rem;
`;

export const UploadWrapper = styled.div`
  width: 100%;
  margin-bottom: 1rem;
`;

export const ImageGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 12px;
  padding: 10px;
`;

export const ImageCard = styled.div`
  position: relative;
  cursor: pointer;
  border-radius: 8px;
  overflow: hidden;

  &:hover {
    opacity: 0.9;
  }
`;

export const Thumbnail = styled.img`
  width: 100%;
  height: 120px;
  object-fit: cover;
`;

export const Overlay = styled.div`
  position: absolute;
  bottom: 0;
  width: 100%;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  text-align: center;
  font-size: 12px;
  padding: 4px;
`;

export const LoadMoreWrapper = styled.div`
  display: flex;
  justify-content: center;
  margin: 1rem 0;
`;
