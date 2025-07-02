"use client";

import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import EXIF from "exif-js";

type ExifData = {
  date?: string;
  camera?: string;
  iso?: string;
  exposure?: string;
  aperture?: string;
  shutterSpeed?: string;
  focalLength?: string;
  ImageWidth?: string;
  ImageHeight?: string;
};

type ImageModalProps = {
  image: string;
  images: string[];
  onClose: () => void;
  onChangeImage: (nextImage: string) => void;
};

// EXIF 노출 시간 포맷
const formatExposure = (value?: string) => {
  if (!value) return "정보 없음";
  const floatVal = parseFloat(value);
  if (!floatVal || isNaN(floatVal)) return "정보 없음";
  const denominator = Math.round(1 / floatVal);
  return `1/${denominator}초`;
};

// 반올림 표시용
const roundExif = (value?: string) => {
  if (!value) return "정보 없음";
  const num = parseFloat(value);
  if (isNaN(num)) return "정보 없음";
  return Math.round(num * 10) / 10;
};

// 이미지 URL 변환
const getImageUrl = (src: string) => {
  if (!src) return "";
  if (src.startsWith("http")) return src;
  const filename = src.replace(/^\/?images\//, "").replace(/^\/+/, "");
  return `http://211.110.44.101:8501/serveImage.cfm?filename=${filename}`;
};

const ImageModal: React.FC<ImageModalProps> = ({
  image,
  images,
  onClose,
  onChangeImage,
}) => {
  const [exifData, setExifData] = useState<ExifData>({});
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const scrollY = useRef(0);

  // 스크롤 고정
  useEffect(() => {
    scrollY.current = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY.current}px`;
    document.body.style.overflow = "hidden";
    document.body.style.width = "100%";

    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.overflow = "";
      document.body.style.width = "";
      window.scrollTo(0, scrollY.current);
    };
  }, [image]);

  // EXIF 로드
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = getImageUrl(image);

    img.onload = () => {
      try {
        EXIF.getData(img, function () {
          const make = EXIF.getTag(this, "Make") as string | undefined;
          const model = EXIF.getTag(this, "Model") as string | undefined;
          const iso = EXIF.getTag(this, "ISOSpeedRatings") as
            | number
            | undefined;
          const date = EXIF.getTag(this, "DateTimeOriginal") as
            | string
            | undefined;
          const exposure = EXIF.getTag(this, "ExposureTime") as
            | number
            | undefined;
          const aperture = EXIF.getTag(this, "FNumber") as number | undefined;
          const shutterSpeed = EXIF.getTag(this, "ShutterSpeedValue") as
            | number
            | undefined;
          const focalLength = EXIF.getTag(this, "FocalLength") as
            | number
            | undefined;
          const ImageWidth = EXIF.getTag(this, "ImageWidth") as
            | number
            | undefined;
          const ImageHeight = EXIF.getTag(this, "ImageHeight") as
            | number
            | undefined;

          setExifData({
            camera: [make, model].filter(Boolean).join(" "),
            date,
            iso: iso?.toString(),
            exposure: exposure?.toString(),
            aperture: aperture?.toString(),
            shutterSpeed: shutterSpeed?.toString(),
            focalLength: focalLength?.toString(),
            ImageWidth: ImageWidth?.toString(),
            ImageHeight: ImageHeight?.toString(),
          });
        });
      } catch (err) {
        console.warn("EXIF 파싱 실패", err);
        setExifData({});
      }
    };

    img.onerror = () => {
      console.error("이미지 로드 실패 or CORS 문제");
      setExifData({});
    };
  }, [image]);

  const normalizedImages = images.map(getImageUrl);
  const currentImageUrl = getImageUrl(image);
  const currentIndex = normalizedImages.findIndex(
    (img) => img === currentImageUrl
  );

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.changedTouches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    touchEndX.current = e.changedTouches[0].clientX;
    if (touchStartX.current !== null && touchEndX.current !== null) {
      const diff = touchStartX.current - touchEndX.current;
      if (Math.abs(diff) > 50) {
        if (diff > 0 && currentIndex < images.length - 1) {
          onChangeImage(images[currentIndex + 1]);
        } else if (diff < 0 && currentIndex > 0) {
          onChangeImage(images[currentIndex - 1]);
        }
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <Overlay onClick={onClose}>
      <TopBar>
        <CloseButton onClick={onClose}>&times;</CloseButton>
      </TopBar>

      <ModalContent
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <ArrowButton
          left
          disabled={currentIndex === 0}
          onClick={() => onChangeImage(images[currentIndex - 1])}
        >
          &#60;
        </ArrowButton>

        <ModalImage src={currentImageUrl} alt="Modal" />

        <ArrowButton
          disabled={currentIndex === images.length - 1}
          onClick={() => onChangeImage(images[currentIndex + 1])}
        >
          &#62;
        </ArrowButton>

        <ExifBox>
          <ExifItem>
            <IconItem src="/svg/camera_icon.svg" alt="카메라" />
            <strong>카메라:</strong> {exifData.camera || "정보 없음"}
          </ExifItem>
          <ExifItem>
            <IconItem src="/svg/camera_shutter_icon.svg" alt="조리개" />
            <strong>F-스톱:</strong>{" "}
            {exifData.aperture
              ? `F/${roundExif(exifData.aperture)}`
              : "정보 없음"}
          </ExifItem>
          <ExifItem>
            <IconItem src="/svg/shutter_speed_icon.svg" alt="셔터스피드" />
            <strong>노출시간:</strong> {formatExposure(exifData.exposure)}
          </ExifItem>
          <ExifItem>
            <IconItem src="/svg/iso_icon.svg" alt="ISO" />
            <strong>ISO:</strong> {exifData.iso || "정보 없음"}
          </ExifItem>
          <ExifItem>
            <IconItem src="/svg/eye_icon.svg" alt="초점거리" />
            <strong>초점거리:</strong>{" "}
            {exifData.focalLength
              ? `${roundExif(exifData.focalLength)}mm`
              : "정보 없음"}
          </ExifItem>
          <ExifItem>
            <IconItem src="/svg/resolution_icon.svg" alt="해상도" />
            <strong>해상도:</strong>{" "}
            {exifData.ImageWidth && exifData.ImageHeight
              ? `${exifData.ImageWidth}x${exifData.ImageHeight}`
              : "정보 없음"}
          </ExifItem>
          <ExifItem>
            <IconItem src="/svg/date_time_icon.svg" alt="촬영시간" />
            <strong>촬영시간:</strong> {exifData.date || "정보 없음"}
          </ExifItem>
        </ExifBox>
      </ModalContent>
    </Overlay>
  );
};

export default ImageModal;

// ---- Styled Components ----

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  justify-content: center;
  align-items: center;
`;

const ModalContent = styled.div`
  position: relative;
  margin-top: 35px;
  max-width: 90vw;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow-y: auto;
`;

const ModalImage = styled.img`
  max-width: 90%;
  max-height: 60vh;
  object-fit: contain;
`;

const ExifBox = styled.div`
  margin-top: 16px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  color: #fff;
  font-size: 14px;
`;

const ExifItem = styled.div`
  display: flex;
  background: rgba(255, 255, 255, 0.1);
  padding: 6px 12px;
  border-radius: 6px;
  align-items: center;
  text-align: center;
  justify-content: center;
  gap: 5px;
`;

const IconItem = styled.img`
  display: flex;
  width: 18px;
  height: 18px;
  filter: brightness(0) invert(1);
  align-items: center;
  justify-content: center;
`;

const CloseButton = styled.button`
  font-size: 2rem;
  color: white;
  background: none;
  border: none;
  cursor: pointer;
`;

const TopBar = styled.div`
  width: 100%;
  display: flex;
  justify-content: end;
  position: absolute;
  gap: 10px;
  top: 10px;
  left: 0;
  padding: 0 5%;
  z-index: 2;
`;

const ArrowButton = styled.button<{ left?: boolean }>`
  position: absolute;
  top: 50%;
  ${({ left }) => (left ? "left: 0px;" : "right: 0px;")}
  transform: translateY(-50%);
  font-size: 2.5rem;
  color: white;
  background: none;
  border: none;
  cursor: pointer;
  opacity: 0.6;

  &:hover {
    opacity: 1;
  }

  &:disabled {
    opacity: 0.2;
    cursor: default;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;
