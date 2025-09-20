import { useRef } from "react";
import { GoogleMap, Marker, useLoadScript, StandaloneSearchBox } from "@react-google-maps/api";
import { AppConstants } from "../../constants/AppConstants";
import { SkeletonBox } from "../SkeletonBox";

const libraries = ["places"];

export function FestivalMapPicker({ mapCenter, setMapCenter, formData, setFormData }) {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: AppConstants.GoogleMapsApiKey,
    libraries,
  });

  const mapRef = useRef(null);
  const searchBoxRef = useRef(null);

  const handlePlacesChanged = () => {
    if (!searchBoxRef.current) return;
    const places = searchBoxRef.current.getPlaces();
    if (!places || places.length === 0) return;

    const place = places[0];
    if (!place.geometry || !place.geometry.location) return;

    const lat = place.geometry.location.lat();
    const lng = place.geometry.location.lng();

    setFormData((prev) => ({
      ...prev,
      positionLat: lat,
      positionLng: lng,
      location: place.formatted_address,
    }));

    if (mapRef.current) mapRef.current.panTo({ lat, lng });
  };

  const handleMapClick = (e) => {
    const lat = e.latLng.lat();
    const lng = e.latLng.lng();
    setFormData((prev) => ({ ...prev, positionLat: lat, positionLng: lng }));
  };

  if (loadError) return <div>Error loading map</div>;
  if (!isLoaded) return <SkeletonBox />;

  return (
    <div style={{ position: "relative", width: "100%", height: "500px" }}>
      <GoogleMap
        center={mapCenter}
        zoom={13}
        mapContainerStyle={{ width: "100%", height: "100%" }}
        onClick={handleMapClick}
        onLoad={(map) => (mapRef.current = map)}
        options={{
          fullscreenControl: false,
          mapTypeControl: false,
          streetViewControl: true,
          zoomControl: false,
          clickableIcons: false,
          keyboardShortcuts: true,
        }}
      >
        <Marker
          position={{
            lat: parseFloat(formData.positionLat),
            lng: parseFloat(formData.positionLng),
          }}
          draggable
          onDragEnd={(e) =>
            setFormData((prev) => ({
              ...prev,
              positionLat: e.latLng.lat(),
              positionLng: e.latLng.lng(),
            }))
          }
        />
      </GoogleMap>

      {/* Standalone Search Box */}
      <div style={{ position: "absolute", top: 10, left: "50%", transform: "translateX(-50%)", width: "80%" }}>
        <StandaloneSearchBox
          onLoad={(ref) => (searchBoxRef.current = ref)}
          onPlacesChanged={handlePlacesChanged}
        >
          <input
            type="text"
            placeholder="Search for a location"
            style={{
              width: "100%",
              borderRadius: "4px",
              border: "1px solid #ccc",
              background: "white",
              boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
              fontSize: "18px",
              padding: "16.5px 0px",
              textIndent: "10px"
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") e.preventDefault();
            }}
          />
        </StandaloneSearchBox>
      </div>
    </div>
  );
}
