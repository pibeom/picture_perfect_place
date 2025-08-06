"use client";

import styled from "styled-components";
import Image from "next/image";
import { useEffect, useState } from "react";

const PhotoContestPage = () => {
  const [overlayImages, setOverlayImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchImages = async () => {
    setError(null);
    try {
      const response = await fetch("/api/images");

      if (!response.ok) {
        throw new Error(`HTTP 에러! 상태: ${response.status}`);
      }

      const data = await response.json();

      setOverlayImages(data);
    } catch (err: unknown) {
      console.error("이미지 로딩 실패:", err);
      setError("이미지를 불러오는 데 실패했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();

    const intervalId = setInterval(fetchImages, 10000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <>
      <BackgroundContainer>
        <Image
          src="/contest.png"
          alt="Background"
          layout="fill"
          objectFit="cover"
          quality={100}
        />
      </BackgroundContainer>

      <OverlayWrapper>
        {isLoading ? (
          <StatusText>이미지 로딩 중...</StatusText>
        ) : error ? (
          <StatusText>{error}</StatusText>
        ) : (
          <>
            {overlayImages[0] && (
              <FirstImage src={overlayImages[0]} alt="사진 1" />
            )}
            {overlayImages[1] && (
              <SecondImage src={overlayImages[1]} alt="사진 2" />
            )}
            {overlayImages[2] && (
              <ThirdImage src={overlayImages[2]} alt="사진 3" />
            )}
          </>
        )}
      </OverlayWrapper>
    </>
  );
};

export default PhotoContestPage;

const StatusText = styled.p`
  color: white;
  font-size: 1.5rem;
  font-weight: bold;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
`;

const BackgroundContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: -1;
`;

const OverlayWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 100vh;

  /* StatusText를 중앙 정렬하기 위해 추가 */
  display: flex;
  justify-content: center;
  align-items: center;
`;

const baseImageStyles = `
  position: absolute;
  height: auto;
  background-color: #333;
`;

const FirstImage = styled.img`
  ${baseImageStyles}
  width: 14.5%;
  max-height: 34%;
  top: 29.4%;
  right: 5.4%;
  transform: rotate(2deg);
`;

const SecondImage = styled.img`
  ${baseImageStyles}
  width: 12.7%;
  max-height: 30%;
  top: 36.8%;
  left: 12.5%;
  transform: translateX(-50%) rotate(-2deg);
`;

const ThirdImage = styled.img`
  ${baseImageStyles}
  width: 10.5%;
  max-height: 25%;
  bottom: 8.5%;
  left: 26%;
  transform: rotate(3deg);
`;
