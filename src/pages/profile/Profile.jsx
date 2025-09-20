import { Container, Div, Main } from "../../components/styles/global/Main.styled";
import { Header } from "../../layouts/Header";
import { NavMenu } from "../../layouts/NavMenu";
import { Footer } from "../../layouts/Footer";

export function Profile() {
  return (
    <Container>
      <NavMenu />
      <Div>
        <Header />
        <Main>

        </Main>
        <Footer />
      </Div>
    </Container>
  );
}
