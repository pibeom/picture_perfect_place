"use client";

import { useEffect, useState } from "react";
import styled from "styled-components";
import ImageModal from "./ImageModal";
import { getImageUrl } from "../../utils/getImageUrl";

type PhotoGalleryProps = {
  images: string[];
};

const PhotoGallery: React.FC<PhotoGalleryProps> = ({ images }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(12);

  // 스크롤 이벤트 핸들러
  useEffect(() => {
    const handleScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 300;
      if (nearBottom && visibleCount < images.length) {
        setVisibleCount((prev) => Math.min(prev + 12, images.length));
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [visibleCount, images.length]);

  const visibleImages = images.slice(0, visibleCount);

  return (
    <>
      <MasonryGrid>
        {visibleImages.map((img, idx) => (
          <ImageWrapper key={idx} onClick={() => setSelectedImage(img)}>
            <Thumbnail
              src={getImageUrl(img, true)}
              alt={`Gallery Image ${idx + 1}`}
            />
          </ImageWrapper>
        ))}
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
