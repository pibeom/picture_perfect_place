"use client";

import { useEffect, useState } from "react";
import styled from "styled-components";
import PhotoGallery from "./components/PhotoGallery";

const GalleryPage = () => {
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await fetch("http://nsmphoto.com/getImage.cfm");
        const text = await res.text();

        const imageArray = text
          .split(",")
          .map((img) => img.trim())
          .filter((img) => img.length > 0);

        setImages(imageArray);
      } catch (error) {
        console.error("이미지를 불러오는 중 오류 발생:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  return (
    <PageWrapper>
      {/* <Title>타이틀 입력 예정</Title> */}
      {loading ? (
        <p style={{ color: "#fff" }}>이미지를 불러오는 중입니다...</p>
      ) : (
        <PhotoGallery images={images} />
      )}
    </PageWrapper>
  );
};

export default GalleryPage;

const PageWrapper = styled.main`
  padding: 40px;
  max-width: 1200px;
  margin: 0 auto;
`;

// const Title = styled.h1`
//   font-size: 2rem;
//   margin-bottom: 24px;
//   text-align: center;
// `;
