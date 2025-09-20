import { useParams, Link, useNavigate } from "react-router-dom";
import {
  Container,
  Div,
  Main,
  DivTitlos,
  Back,
} from "../../components/styles/global/Main.styled";
import { Header } from "../../layouts/Header";
import { NavMenu } from "../../layouts/NavMenu";
import { Footer } from "../../layouts/Footer";
import { useEffect, useState } from "react";
import { FestivalHttpService } from "../../httpServices/FestivalHttpService";
import { IoMdArrowRoundBack } from "react-icons/io";

export function FestivalDetails() {
  const { id } = useParams();
  const [festival, setFestival] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFestival = async () => {
      try {
        const data = await FestivalHttpService.getFestivalById(id);
        setFestival(data);
      } catch (err) {
        console.error("Error fetching festival by id:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFestival();
  }, [id]);

  if (loading) return <p>Loading festival...</p>;
  if (!festival) return <p>Festival not found</p>;

  return (
    <Container>
      <NavMenu />
      <Div>
        <Header />
        <Main>
          <DivTitlos>
            <Back onClick={() => navigate("/festivals")}>
              <IoMdArrowRoundBack style={{ color: "white" }} />
            </Back>
            <h1>{festival.title}</h1>
          </DivTitlos>
          <img
            src={festival.image}
            alt={festival.title}
            style={{ maxWidth: "100%" }}
          />
          <p>{festival.description}</p>
          <p>
            📅 {festival.date} ⏰ {festival.time}
          </p>
          <p>📍 {festival.location}</p>
          <p>🏷️ {festival.category}</p>
        </Main>
        <Footer />
      </Div>
    </Container>
  );
}
