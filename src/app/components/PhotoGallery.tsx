"use client";

import { useEffect, useState } from "react";
import styled from "styled-components";
import Masonry from "react-masonry-css";
import ImageModal from "./ImageModal";
import { getImageUrl } from "../../utils/getImageUrl";

type PhotoGalleryProps = {
  images: string[];
};

const PhotoGallery: React.FC<PhotoGalleryProps> = ({ images }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(12);

  // 무한 스크롤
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

  // 브레이크포인트 정의
  const breakpointColumnsObj = {
    default: 3,
    1024: 2,
    600: 1,
  };

  return (
    <>
      <MasonryGrid
        breakpointCols={breakpointColumnsObj}
        className="masonry-grid"
        columnClassName="masonry-column"
      >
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

const MasonryGrid = styled(Masonry)`
  display: flex;
  margin-top: 40px;

  .masonry-column {
    background-clip: padding-box;
    margin-left: 16px;

    &:first-child {
      margin-left: 0;
    }
  }

  .masonry-column > div {
    margin-bottom: 16px;
  }
`;

const ImageWrapper = styled.div`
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
