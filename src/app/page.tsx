"use client";

import PhotoGallery from "./components/PhotoGallery";
import styled from "styled-components";

const GalleryPage = () => {
  return (
    <PageWrapper>
      {/* <Title>타이틀 입력 예정</Title> */}
      <PhotoGallery images={images} />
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

const images = [
  "photo1.jpg",
  "photo2.jpg",
  "photo3.jpg",
  "photo4.jpg",
  "photo5.jpg",
  "photo6.jpg",
  "photo7.jpg",
  "photo8.jpg",
  "photo9.jpg",
  "photo10.jpg",
  "photo11.jpg",
  "photo12.jpg",
  "photo13.jpg",
  "photo14.jpg",
  "photo15.jpg",
  "photo16.jpg",
];
