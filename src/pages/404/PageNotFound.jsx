import { Link } from "react-router";
import {
  Container,
  Div,
  Overlay,
  Content,
  Message,
  Button,
  Divider,
  SocialMedia,
  SocialIcon
} from "../../components/styles/pages/404/PageNotFound.styled";
import { FaHome, FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa"; // Importing icons from react-icons

export function PageNotFound() {
  return(
    <Div>
      <Overlay />
      <Container style={{display:"block"}}>
        <Content>

          <Message style={{marginTop:"-45px"}}>
            <h1>ΔΕΝ ΒΡΕΘΗΚΕ</h1>
            <p>Η σελίδα που αναζητάτε δεν υπάρχει</p>
          </Message>

          <Link to="/" style={{textDecoration:"none"}}>
            <Button>
              <FaHome style={{ marginRight: "8px" }} />
              <span>ΑΡΧΙΚΗ</span>
            </Button>
          </Link>
        </Content>
      </Container>
    </Div>
  )
}
