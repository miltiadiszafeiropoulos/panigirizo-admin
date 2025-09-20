import { useState, useEffect } from "react";
import { FileHttpService } from "../httpServices/FileHttpService";
import { TiDelete } from "react-icons/ti";
import { Button } from "./styles/global/Form.styled";
import { UploadPhotos } from "./UploadPhotos";
import {
  StyledModal,
  InsideModal,
  CloseButton,
  Title,
  UploadWrapper,
  ImageGrid,
  ImageCard,
  Thumbnail,
  Overlay,
  LoadMoreWrapper,
} from "./styles/components/ImageModal.styled";

// Helper: pagination math
function calculateStartEnd(page) {
  const start = (page - 1) * 25 + 1;
  const end = page * 25;
  return { start, end };
}

export function ImageModal({ open, onClose, onImageSelect }) {
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (open) {
      setPage(1);
      setPhotos([]);
      fetchPhotos(1);
    }
  }, [open]);

  const fetchPhotos = async (pageNum) => {
    const { start, end } = calculateStartEnd(pageNum);
    try {
      const photosData = await FileHttpService.getFilesByType("image", start, end);
      if (pageNum === 1) {
        setPhotos(photosData);
      } else {
        setPhotos((prev) => [...prev, ...photosData]);
      }
    } catch (err) {
      console.error("Error fetching photos:", err);
    }
  };

  const handlePhotoUpload = (newPhoto) => {
    setPhotos((prev) => [newPhoto, ...prev]);
  };

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchPhotos(nextPage);
  };

  if (!open) return null;

  return (
    <StyledModal onClick={onClose}>
      <InsideModal onClick={(e) => e.stopPropagation()}>
        {/* Close button */}
        <CloseButton onClick={onClose}>
          <TiDelete />
        </CloseButton>

        {/* Title */}
        <Title>Choose a photo for the product</Title>

        {/* Upload */}
        <UploadWrapper>
          <UploadPhotos onPhotoUpload={handlePhotoUpload} />
        </UploadWrapper>

        {/* Image list */}
        <ImageGrid>
          {photos.map((photo) => (
            <ImageCard
              key={photo.id}
              onClick={() => {
                onImageSelect(photo.publicURL);
                onClose();
              }}
            >
              <Thumbnail src={photo.publicURL} alt={photo.fileName} />
              <Overlay>Choose</Overlay>
            </ImageCard>
          ))}
        </ImageGrid>

        {/* Load more */}
        {photos.length % 25 === 0 && photos.length !== 0 && (
          <LoadMoreWrapper>
            <Button type="button" onClick={loadMore}>Load More</Button>
          </LoadMoreWrapper>
        )}
      </InsideModal>
    </StyledModal>
  );
}
