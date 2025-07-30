"use client";

import { useEffect, useState } from "react";
import styled from "styled-components";
import Masonry from "react-masonry-css";
import ImageModal from "./ImageModal";
import { getImageUrl } from "../../utils/getImageUrl";
import LoadingSpinner from "./LoadingSpinner";

type PhotoGalleryProps = {
  images: string[];
};

const PhotoGallery: React.FC<PhotoGalleryProps> = ({ images }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(12);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isFetchingMore, setIsFetchingMore] = useState<boolean>(false);

  // 초기 로딩 처리
  useEffect(() => {
    if (images.length > 0) {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [images]);

  // 무한 스크롤 처리
  useEffect(() => {
    const handleScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 300;

      if (nearBottom && visibleCount < images.length && !isFetchingMore) {
        setIsFetchingMore(true);

        setTimeout(() => {
          setVisibleCount((prev) => Math.min(prev + 12, images.length));
          setIsFetchingMore(false);
        }, 0);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [visibleCount, images.length, isFetchingMore]);

  const visibleImages = images.slice(0, visibleCount);

  const breakpointColumnsObj = {
    default: 3,
    1024: 2,
    600: 1,
  };

  return (
    <>
      {isLoading ? (
        <LoadingSpinner />
      ) : (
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

          {isFetchingMore && <LoadingSpinner />}

          {selectedImage && (
            <ImageModal
              image={selectedImage}
              images={images}
              onClose={() => setSelectedImage(null)}
              onChangeImage={(next) => setSelectedImage(next)}
            />
          )}
        </>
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
