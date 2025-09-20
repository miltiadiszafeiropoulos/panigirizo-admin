import { useState } from "react";
import Swal from "sweetalert2";
import { ImageModal } from "../ImageModal";
import { FaTrash, FaUpload } from "react-icons/fa";
import {
  Wrapper,
  Label,
  PreviewWrapper,
  PreviewImage,
  RemoveButton,
  UploadButton,
} from "../styles/addFestivalPickers/FestivalImagePicker.styled"

export function FestivalImagePicker({ imagePreview, onSelectImage, onRemoveImage, onScanPoster }) {
  const [imageModalOpen, setImageModalOpen] = useState(false);

  const handleImageSelect = async (url) => {
    onSelectImage(url);
    setImageModalOpen(false);
    
      // Ask user if they want AI to autocomplete fields
      const result = await Swal.fire({
        title: 'Use AI to autocomplete fields?',
        text: "We can try to read the poster and fill details automatically.",
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Yes, use AI',
        cancelButtonText: 'No, just keep image',
      });

      if (result.isConfirmed) {
        onScanPoster(url);
      }
    
  };

  return (
    <Wrapper>
      <Label>Festival Image</Label>
      {imagePreview ? (
        <PreviewWrapper>
          <PreviewImage src={imagePreview} alt="preview" />
          <RemoveButton type="button" onClick={onRemoveImage}>
            <FaTrash />
          </RemoveButton>
        </PreviewWrapper>
      ) : (
        <UploadButton type="button" onClick={() => setImageModalOpen(true)}>
          <FaUpload />
          Select or Upload Image
        </UploadButton>
      )}

      <ImageModal
        open={imageModalOpen}
        onClose={() => setImageModalOpen(false)}
        onImageSelect={handleImageSelect}
      />
    </Wrapper>
  );
}
