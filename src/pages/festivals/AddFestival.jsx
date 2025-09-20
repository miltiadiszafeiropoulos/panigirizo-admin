import { useState, useRef } from "react";
import { FestivalHttpService } from "../../httpServices/FestivalHttpService";
import {
  Container,
  Div,
  Main,
} from "../../components/styles/global/Main.styled";
import { Header } from "../../layouts/Header";
import { NavMenu } from "../../layouts/NavMenu";
import { Footer } from "../../layouts/Footer";
// Loader
import { Loader } from "../../components/Loader";

// form styled
import {
  Form,
  Field,
  StyledInput,
  FloatingLabel,
  Button,
} from "../../components/styles/global/Form.styled";

// pickers
import { FestivalMapPicker } from "../../components/addFestivalPickers/FestivalMapPicker";
import { FestivalImagePicker } from "../../components/addFestivalPickers/FestivalImagePicker";
import { FestivalDateTimePicker } from "../../components/addFestivalPickers/FestivalDateTimePicker";

// ai scan
import { posterScanner } from "../../components/posterScanner";

const defaultCenter = { lat: 37.9838, lng: 23.7275 };

export function AddFestival() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    category: "",
    imagePreview: "",
    positionLat: defaultCenter.lat,
    positionLng: defaultCenter.lng,
    location: "",
    link: "",
  });

  const [mapCenter, setMapCenter] = useState(defaultCenter);
  const autocompleteRef = useRef(null);
  const [loadingScan, setLoadingScan] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        date: formData.date,
        time: formData.time,
        category: formData.category,
        image: formData.imagePreview,
        position: [
          parseFloat(formData.positionLat),
          parseFloat(formData.positionLng),
        ],
        location: formData.location,
        link: formData.link,
      };

      await FestivalHttpService.createFestival(payload);
      alert("Festival created successfully!");

      // reset form
      setFormData({
        title: "",
        description: "",
        date: "",
        time: "",
        category: "",
        imagePreview: "",
        positionLat: defaultCenter.lat,
        positionLng: defaultCenter.lng,
        location: "",
        link: "",
      });
      setMapCenter(defaultCenter);
    } catch (error) {
      console.error(error);
      alert("Error creating festival. Check console.");
    }
  };

  // Gemini scans the poster to exctract the data
  const handleScanPoster = async (url) => {
    setLoadingScan(true); // show loader

    try {
      const parsed = await posterScanner(url);

      // Convert date from "DD-MM-YYYY" -> "YYYY-MM-DD"
      const [day, month, year] = parsed.date.split("-");
      const isoDate = `${year}-${month}-${day}`;

      let newFormData = {
        ...formData,
        ...parsed,
        date: isoDate,
        imagePreview: url,
      };

      if (parsed.location && window.google) {
        try {
          const geocoder = new window.google.maps.Geocoder();
          geocoder.geocode({ address: parsed.location }, (results, status) => {
            if (status === "OK" && results[0]) {
              const loc = results[0].geometry.location;
              const coords = { lat: loc.lat(), lng: loc.lng() };
              newFormData.positionLat = coords.lat;
              newFormData.positionLng = coords.lng;
              setFormData(newFormData);
              setMapCenter(coords);
            } else {
              console.warn("Geocoding failed:", status);
              setFormData(newFormData);
            }
            setLoadingScan(false); // ✅ stop loader after geocode callback
          });
        } catch (err) {
          console.error("Geocoding error:", err);
          setFormData(newFormData);
          setLoadingScan(false);
        }
      } else {
        setFormData(newFormData);
        setLoadingScan(false);
      }
      return parsed;
    } catch (err) {
      console.error("Poster scan failed:", err);
      setLoadingScan(false);
      return null;
    }
  };

  return (
    <Container>
      <NavMenu />
      <Div>
        <Header />
        <Main>
          <h2>Add New Festival</h2>
          {/* Loader overlay */}
          {loadingScan && (
            <div>
              <Loader />
            </div>
          )}
          <Form onSubmit={handleSubmit}>
            {/* Image Picker */}
            <FestivalImagePicker
              imagePreview={formData.imagePreview}
              onSelectImage={(url) =>
                setFormData((prev) => ({ ...prev, imagePreview: url }))
              }
              onRemoveImage={() =>
                setFormData((prev) => ({ ...prev, imagePreview: "" }))
              }
              onScanPoster={handleScanPoster} // 👈 new
            />

            {/* Title */}
            <Field>
              <StyledInput
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder=" "
                required
              />
              <FloatingLabel>Title *</FloatingLabel>
            </Field>

            {/* Description */}
            <Field>
              <StyledInput
                as="textarea"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder=" "
                rows={4}
                required
                style={{ width: "100%", resize: "vertical" }} // force width same as field
              />
              <FloatingLabel>Description *</FloatingLabel>
            </Field>

            {/* Date & Time */}
            <FestivalDateTimePicker
              date={formData.date}
              time={formData.time}
              onDateChange={(val) =>
                setFormData((prev) => ({ ...prev, date: val }))
              }
              onTimeChange={(val) =>
                setFormData((prev) => ({ ...prev, time: val }))
              }
            />

            {/* Category */}
            <Field>
              <StyledInput
                as="select"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                style={{ cursor: "pointer" }}
              >
                <option value="" disabled>
                  -- Επιλέξτε κατηγορία --
                </option>
                <option value="Πανηγύρια">Πανηγύρια</option>
                <option value="Ήθη & Έθιμα">Ήθη & Έθιμα</option>
                <option value="Γλέντια & Εκδηλώσεις συλλόγων">
                  Γλέντια & Εκδηλώσεις συλλόγων
                </option>
                <option value="Στέκια με ζωντανή μουσική">
                  Στέκια με ζωντανή μουσική
                </option>
              </StyledInput>
              <FloatingLabel>Category *</FloatingLabel>
            </Field>

            {/* Lat/Lng */}
            <div style={{ display: "flex", gap: "1rem" }}>
              <Field style={{ flex: 1 }}>
                <StyledInput
                  name="positionLat"
                  value={formData.positionLat}
                  onChange={handleChange}
                  placeholder=" "
                />
                <FloatingLabel>Latitude</FloatingLabel>
              </Field>
              <Field style={{ flex: 1 }}>
                <StyledInput
                  name="positionLng"
                  value={formData.positionLng}
                  onChange={handleChange}
                  placeholder=" "
                />
                <FloatingLabel>Longitude</FloatingLabel>
              </Field>
            </div>

            {/* Map Picker */}
            <FestivalMapPicker
              mapCenter={mapCenter}
              setMapCenter={setMapCenter}
              formData={formData}
              setFormData={setFormData}
              autocompleteRef={autocompleteRef}
            />

            {/* Link */}
            <Field>
              <StyledInput
                name="link"
                type="url"
                value={formData.link}
                onChange={handleChange}
                placeholder=" "
              />
              <FloatingLabel>Ticket - Link (optional)</FloatingLabel>
            </Field>

            {/* Submit */}
            <Button style={{ maxWidth: "500px", margin: "auto" }} type="submit">
              Create Festival
            </Button>
          </Form>
        </Main>
        <Footer />
      </Div>
    </Container>
  );
}
