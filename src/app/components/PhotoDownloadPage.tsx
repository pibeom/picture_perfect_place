"use client";

import { useState, useEffect } from "react";
import styled from "styled-components";
import LoadingSpinner from "./LoadingSpinner";

const DownloadPage = () => {
  const [filename, setFilename] = useState<string | null>(null);
  const isLoading = true;
  useEffect(() => {
    const path = window.location.pathname;

    const parts = path.split("/");
    const currentFilename = parts[parts.length - 1];

    if (currentFilename) {
      setFilename(currentFilename);
    }
  }, []);

  if (!filename) {
    return (
      <Wrapper>
        {/* <div>잘못된 경로 or 이미지를 불러오는 중...</div> */}
        {isLoading ? <LoadingSpinner /> : <div>이미지 로드됨</div>}
      </Wrapper>
    );
  }

  const imageUrl = `/original-image/${filename}`;

  return (
    <Wrapper>
      <ImageContainer>
        <StyledImage src={imageUrl} alt={filename} />
      </ImageContainer>
      <DownloadButton href={imageUrl} download={filename}>
        이미지 다운로드
      </DownloadButton>
    </Wrapper>
  );
};

export default DownloadPage;

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px;
  margin-top: 40px;
`;
const ImageContainer = styled.div`
  max-width: 900px;
  width: 100%;
  margin-bottom: 20px;
`;
const StyledImage = styled.img`
  width: 100%;
  height: auto;
  border: 1px solid #ccc;
`;
const DownloadButton = styled.a`
  background-color: #0070f3;
  color: white;
  padding: 12px 24px;
  text-decoration: none;
  font-weight: bold;
  border-radius: 8px;
  &:hover {
    background-color: #0059c1;
  }
`;
