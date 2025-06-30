"use client";

import { useState } from "react";
import styled from "styled-components";
import ImageModal from "./ImageModal";

type PhotoGalleryProps = {
  images: string[];
};

const PhotoGallery: React.FC<PhotoGalleryProps> = ({ images }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // const getImageUrl = (src: string) =>
  //   src.startsWith("http") ? src : `http://nsmphoto.com/images/${src}`;

  return (
    <>
      <MasonryGrid>
        {images.map((img, idx) => {
          console.log(`이미지출력확인 ${idx + 1}:`, img); // 추가
          return (
            <ImageWrapper key={idx} onClick={() => setSelectedImage(img)}>
              <Thumbnail src={img} alt={`Gallery Image ${idx + 1}`} />
            </ImageWrapper>
          );
        })}
      </MasonryGrid>

      {selectedImage && (
        <ImageModal
          image={selectedImage}
          images={images}
          onClose={() => setSelectedImage(null)}
          onChangeImage={(next) => setSelectedImage(next)}
        />
      )}
    </>
  );
};

export default PhotoGallery;

const MasonryGrid = styled.div`
  column-count: 3;
  column-gap: 16px;
  margin-top: 40px;

  @media (max-width: 1024px) {
    column-count: 2;
  }

  @media (max-width: 600px) {
    column-count: 1;
  }
`;

const ImageWrapper = styled.div`
  break-inside: avoid;
  margin-bottom: 16px;
  overflow: hidden;
  cursor: zoom-in;
`;

const Thumbnail = styled.img`
  width: 100%;
  height: auto;
  display: block;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.02);
  }
`;
