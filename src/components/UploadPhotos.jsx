// File: components/UploadPhotos.jsx
import { useRef, useState } from 'react';
import {
  Contain,
  Input,
  Browse,
  ProgressWrapper,
  StyledProgress,
} from "../components/styles/components/UploadPhotos.styled";
import { useTheme } from 'styled-components'; 
import { FileHttpService } from '../httpServices/FileHttpService';
import { createGlobalSwal } from "../components/styles/global/globalSwal";

export function UploadPhotos({ onPhotoUpload }) {
  const theme = useTheme();
  const themeSwal = createGlobalSwal(theme);
  const fileInputRef = useRef(null);

  // States for overall progress and file count
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [currentFileIndex, setCurrentFileIndex] = useState(0);
  const [totalFiles, setTotalFiles] = useState(0);

  const handleFileChange = async (e) => {
    const selectedFiles = e.target.files;
    if (selectedFiles && selectedFiles.length > 0) {
      setTotalFiles(selectedFiles.length);
      setUploading(true);

      for (let i = 0; i < selectedFiles.length; i++) {
        setCurrentFileIndex(i + 1);
        const file = selectedFiles[i];

        // Validate only PNG/JPG/GIF up to 15MB
        if (
          (file.type === 'image/png' || file.type === 'image/jpeg' || file.type === "image/gif") &&
          file.size <= 15 * 1024 * 1024
        ) {
          try {
            const formData = new FormData();
            formData.append('file', file);

            await FileHttpService.uploadFile(formData, {
              onUploadProgress: (progressEvent) => {
                const percentForThisFile = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                const overall = ((i * 100) + percentForThisFile) / selectedFiles.length;
                setUploadProgress(overall);
              },
            }).then((response) => {
              const formattedImage = {
                publicURL: response?.publicURL,
                fileName: response?.fileName || file.name,
                contentType: response?.contentType || file.type,
                id: response?.id,
              };
              if (onPhotoUpload) {
                onPhotoUpload(formattedImage);
              }
            });
          } catch (error) {
            console.error("Error uploading file", error);
            themeSwal.fire({
              background: theme.global.background,
              icon: 'error',
              title: "Upload Error",
              text: `Could not upload file: ${file.name}`,
            });
          }
        } else {
          themeSwal.fire({
            background: theme.global.background,
            icon: 'error',
            title: "Invalid File",
            text: "Only PNG, JPG, GIF files up to 15MB are allowed.",
          });
        }
      }

      setUploading(false);
      setUploadProgress(0);
      setCurrentFileIndex(0);
      setTotalFiles(0);
    }
  };

  const selectFiles = () => {
    fileInputRef.current.click();
  };

  // Drag and Drop Handlers
  const onDragOver = (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
  };

  const onDragLeave = (event) => {
    event.preventDefault();
  };

  const onDrop = (event) => {
    event.preventDefault();
    const files = event.dataTransfer.files;
    handleFileChange({ target: { files } });
  };

  return (
    <>
      <div 
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
      >
        <Contain>
          <span>
            Drag and drop images or{" "}
            <Browse role="button" onClick={selectFiles} style={{ cursor: "pointer" }}>
              Browse
            </Browse>
          </span>
        </Contain>
        <Input
          name="file"
          type="file"
          multiple
          ref={fileInputRef}
          onChange={handleFileChange}
        />
      </div>

      <div style={{ margin:"12px 0px", color:"white" }}>
        Limit: PNG, JPG, GIF up to 15MB
      </div>

      {uploading && (
        <div style={{ marginTop: "10px" }}>
          <div style={{ margin: "7px 0px", color: theme.global.color }}>
            Uploading {currentFileIndex} / {totalFiles}
          </div>

          <ProgressWrapper style={{ color: theme.global.color }}>
            <StyledProgress value={uploadProgress} max="100">
              {uploadProgress}%
            </StyledProgress>
            <span>{Math.round(uploadProgress)}%</span>
          </ProgressWrapper>
        </div>
      )}
    </>
  );
}
