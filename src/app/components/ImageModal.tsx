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

const formatExposure = (value?: string) => {
  if (!value) return "정보 없음";
  const floatVal = parseFloat(value);
  if (!floatVal || isNaN(floatVal)) return "정보 없음";
  const denominator = Math.round(1 / floatVal);
  return `1/${denominator}초`;
};

const ImageModal: React.FC<ImageModalProps> = ({
  image,
  images,
  onClose,
  onChangeImage,
}) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [exifData, setExifData] = useState<ExifData>({});

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const scrollY = useRef(0);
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

  useEffect(() => {
    const img = new Image();
    img.src = `/images/${image}`;
    img.onload = () => {
      EXIF.getData(img, function () {
        const make = EXIF.getTag<string>(img, "Make");
        const model = EXIF.getTag<string>(img, "Model");
        const iso = EXIF.getTag<number>(img, "ISOSpeedRatings");
        const date = EXIF.getTag<string>(img, "DateTimeOriginal");
        const exposure = EXIF.getTag<number>(img, "ExposureTime");
        const aperture = EXIF.getTag<number>(img, "FNumber");
        const shutterSpeed = EXIF.getTag<number>(img, "ShutterSpeedValue");
        const focalLength = EXIF.getTag<number>(img, "FocalLength");
        const ImageWidth = EXIF.getTag<number>(img, "ImageWidth");
        const ImageHeight = EXIF.getTag<number>(img, "ImageHeight");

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
    };
  }, [image]);

  const currentIndex = images.indexOf(image);

  // const handleDownload = async () => {
  //   const imageUrl = `/images/${image}`;
  //   const response = await fetch(imageUrl);
  //   const blob = await response.blob();
  //   const blobUrl = window.URL.createObjectURL(blob);

  //   const link = document.createElement("a");
  //   link.href = blobUrl;
  //   link.download = `사진맛집_${image}`;
  //   document.body.appendChild(link);
  //   link.click();
  //   document.body.removeChild(link);
  //   window.URL.revokeObjectURL(blobUrl);
  // };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.changedTouches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    touchEndX.current = e.changedTouches[0].clientX;

    if (
      touchStartX.current !== null &&
      touchEndX.current !== null &&
      Math.abs(touchStartX.current - touchEndX.current) > 50
    ) {
      const diff = touchStartX.current - touchEndX.current;
      if (diff > 0 && currentIndex < images.length - 1) {
        onChangeImage(images[currentIndex + 1]);
      } else if (diff < 0 && currentIndex > 0) {
        onChangeImage(images[currentIndex - 1]);
      }
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <Overlay onClick={onClose}>
      <TopBar>
        {/* <DownloadIcon onClick={handleDownload} title="이미지 다운로드">
          <DownloadIconItem
            src="/svg/download_icon.svg"
            alt="다운로드 아이콘 이미지"
          />
        </DownloadIcon> */}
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

        <ModalImage ref={imgRef} src={`/images/${image}`} alt="Modal" />

        <ArrowButton
          disabled={currentIndex === images.length - 1}
          onClick={() => onChangeImage(images[currentIndex + 1])}
        >
          &#62;
        </ArrowButton>

        <ExifBox>
          <ExifItem>
            <IconItem src="/svg/camera_icon.svg" alt="카메라 아이콘" />
            <strong>카메라:</strong> {exifData.camera || "정보 없음"}
          </ExifItem>
          <ExifItem>
            <IconItem src="/svg/camera_shutter_icon.svg" alt="조리개" />
            <strong>F-스톱:</strong>{" "}
            {exifData.aperture ? `F/${exifData.aperture}` : "정보 없음"}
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
            {exifData.focalLength ? `${exifData.focalLength}mm` : "정보 없음"}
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
  // vertical-align: middle;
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

// const DownloadIcon = styled.button`
//   font-size: 1.8rem;
//   color: white;
//   background: none;
//   border: none;
//   cursor: pointer;

//   &:hover {
//     opacity: 0.8;
//   }
// `;

// const DownloadIconItem = styled.img`
//   display: flex;
//   width: 20px;
//   height: 20px;
//   // vertical-align: middle;
//   filter: brightness(0) invert(1);
//   align-items: center;
//   justify-content: center;
// `;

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
