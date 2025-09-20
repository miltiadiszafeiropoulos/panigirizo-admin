import { useEffect, useState } from "react";
import { Link } from "react-router-dom"; // <- import Link
import {
  Container,
  Div,
  Main,
} from "../../components/styles/global/Main.styled";
import { Header } from "../../layouts/Header";
import { NavMenu } from "../../layouts/NavMenu";
import { Footer } from "../../layouts/Footer";
import { SkeletonBox } from "../../components/SkeletonBox";

// festival css
import {
  Grid,
  Card,
  MoreButton,
} from "../../components/styles/pages/festivals/Festivals.styled";

// httpservice
import { FestivalHttpService } from "../../httpServices/FestivalHttpService";

// filters
import { FestivalFilters } from "../../components/FestivalFilters";

export function Festivals() {
  const [festivals, setFestivals] = useState([]);
  const [filteredFestivals, setFilteredFestivals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFestivals = async () => {
      try {
        const data = await FestivalHttpService.getFestivals();
        setFestivals(data);
        setFilteredFestivals(data); // initialize filtered list
      } catch (err) {
        console.error("Error fetching festivals:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchFestivals();
  }, []);

  const handleFilter = ({ search, startDate, endDate }) => {
    let filtered = festivals;

    // search filter
    if (search) {
      filtered = filtered.filter(
        (f) =>
          f.title.toLowerCase().includes(search.toLowerCase()) ||
          f.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    // date range filter
    if (startDate) {
      filtered = filtered.filter((f) => new Date(f.date) >= startDate);
    }
    if (endDate) {
      filtered = filtered.filter((f) => new Date(f.date) <= endDate);
    }

    setFilteredFestivals(filtered);
  };

  // skeleton loading
  if (loading)
    return (
      <Container>
        <NavMenu />
        <Div>
          <Header />
          <Main>
            <h2>All Festivals</h2>
            <Grid>
              {Array.from({ length: 9 }).map((_, index) => (
                <Card key={index}>
                  <SkeletonBox height={180} /> {/* image skeleton */}
                  <div className="content">
                    <SkeletonBox height={24} width="60%" /> {/* title */}
                    <SkeletonBox height={16} width="90%" /> {/* description */}
                    <SkeletonBox height={14} width="80%" /> {/* meta */}
                    <SkeletonBox height={14} width="50%" /> {/* meta line 2 */}
                  </div>
                  <SkeletonBox height={40} /> {/* button */}
                </Card>
              ))}
            </Grid>
          </Main>
          <Footer />
        </Div>
      </Container>
    );

  return (
    <Container>
      <NavMenu />
      <Div>
        <Header />
        <Main>
          <h2>All Festivals</h2>

          {/* Filters */}
          <FestivalFilters onFilter={handleFilter} />

          <Grid>
            {filteredFestivals.map((f) => (
              <Card key={f.id}>
                <img src={f.image} alt={f.title} />
                <div className="content">
                  <h3>{f.title}</h3>
                  <p>{f.description}</p>
                  <div className="meta">
                    📅 {f.date} ⏰ {f.time}
                    <br />
                    📍 {f.location}
                    <br />
                    🏷️ {f.category}
                  </div>
                </div>
                <Link to={`/festivals/${f.id}`}>
                  <MoreButton>More</MoreButton>
                </Link>
              </Card>
            ))}
          </Grid>
        </Main>
        <Footer />
      </Div>
    </Container>
  );
}
