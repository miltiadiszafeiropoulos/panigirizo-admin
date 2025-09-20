import { FooterDiv } from "../components/styles/global/Footer.styled";

export function Footer() {
  return (
    <FooterDiv>
      <div>
        <p>Copyright © {new Date().getFullYear()} ΠΑΝΗΓΥΡΙΖΩ</p>
      </div>
    </FooterDiv>
  );
}
