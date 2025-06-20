"use client";

import { useState } from "react";
import styled from "styled-components";
import ImageModal from "./ImageModal";

type PhotoGalleryProps = {
  images: string[];
};

const PhotoGallery: React.FC<PhotoGalleryProps> = ({ images }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <>
      <Grid>
        {images.map((img, idx) => (
          <Thumbnail
            key={idx}
            src={`/images/${img}`}
            alt={`Gallery Image ${idx + 1}`}
            onClick={() => setSelectedImage(img)}
          />
        ))}
      </Grid>

      {selectedImage && (
        <ImageModal
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </>
  );
};

export default PhotoGallery;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 10px;
`;

const Thumbnail = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  // border-radius: 8px;
  cursor: zoom-in;
`;
