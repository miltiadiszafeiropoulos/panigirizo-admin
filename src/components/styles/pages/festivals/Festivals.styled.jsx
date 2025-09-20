import styled from "styled-components";

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 2rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const Card = styled.div`
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  img {
    width: 100%;
    height: 180px;
    object-fit: cover;
  }

  .content {
    padding: 1rem;

    h3 {
      margin: 0 0 0.5rem;
      font-size: 23px;
      color: #333;
    }

    p {
      font-size: 16px;
      color: #555;
      margin: 0 0 0.5rem;
    }

    .meta {
      font-size: 14px;
      color: #777;
      margin-bottom: 0.5rem;
    }
  }
`;

export const MoreButton = styled.button`
  background: ${({ theme }) => theme.global.blue || "#1976d2"};
  color: #fff;
  border: none;
  border-radius: 0px 0px 4px 4px;
  padding: 13px 12px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.85rem;
  width: 100%;
  transition: background 0.2s;

  &:hover {
    background: #005bb5;
  }
`;
