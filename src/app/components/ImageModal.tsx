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
  onClose: () => void;
};

// 노출 시간을 1/x초로 변환하는 함수
const formatExposure = (value: string | undefined): string => {
  if (!value) return "정보 없음";

  const floatVal = parseFloat(value);
  if (!floatVal || isNaN(floatVal)) return "정보 없음";

  const denominator = Math.round(1 / floatVal);
  return `1/${denominator}초`;
};

const ImageModal: React.FC<ImageModalProps> = ({ image, onClose }) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [exifData, setExifData] = useState<ExifData>({});

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;

    img.onload = () => {
      EXIF.getData(img, function () {
        const make = EXIF.getTag(this, "Make");
        const model = EXIF.getTag(this, "Model");
        const iso = EXIF.getTag(this, "ISOSpeedRatings");
        const date = EXIF.getTag(this, "DateTimeOriginal");
        const exposure = EXIF.getTag(this, "ExposureTime");
        const aperture = EXIF.getTag(this, "FNumber");
        const shutterSpeed = EXIF.getTag(this, "ShutterSpeedValue");
        const focalLength = EXIF.getTag(this, "FocalLength");
        const ImageWidth = EXIF.getTag(this, "ImageWidth");
        const ImageHeight = EXIF.getTag(this, "ImageHeight");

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

  return (
    <Overlay onClick={onClose}>
      <CloseButton onClick={onClose}>&times;</CloseButton>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalImage ref={imgRef} src={`/images/${image}`} alt="Modal" />
        <ExifBox>
          <ExifItem>
            <IconItem src="/svg/camera_icon.svg" alt="카메라 아이콘 이미지" />
            <strong>카메라:</strong> {exifData.camera || "정보 없음"}
          </ExifItem>
          <ExifItem>
            <IconItem
              src="/svg/camera_shutter_icon.svg"
              alt="조리개 아이콘 이미지"
            />
            <strong>F-스톱:</strong>{" "}
            {exifData.aperture ? `F/${exifData.aperture}` : "정보 없음"}
          </ExifItem>
          <ExifItem>
            <IconItem
              src="/svg/shutter_speed_icon.svg"
              alt="셔터스피드 아이콘 이미지"
            />
            <strong>노출시간:</strong> {formatExposure(exifData.exposure)}
          </ExifItem>
          <ExifItem>
            <IconItem src="/svg/iso_icon.svg" alt="ISO 아이콘 이미지" />
            <strong>ISO:</strong> {exifData.iso || "정보 없음"}
          </ExifItem>
          <ExifItem>
            <IconItem src="/svg/eye_icon.svg" alt="눈 아이콘 이미지" />
            <strong>초점거리:</strong>{" "}
            {exifData.focalLength ? `${exifData.focalLength}mm` : "정보 없음"}
          </ExifItem>
          <ExifItem>
            <IconItem
              src="/svg/resolution_icon.svg"
              alt="해상도 아이콘 이미지"
            />
            <strong>해상도:</strong>{" "}
            {exifData.ImageWidth && exifData.ImageHeight
              ? `${exifData.ImageWidth} x ${exifData.ImageHeight}`
              : "정보 없음"}
          </ExifItem>
          <ExifItem>
            <IconItem
              src="/svg/date_time_icon.svg"
              alt="해상도 아이콘 이미지"
            />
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
  margin-top: 25px;
  max-width: 90vw;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow-y: auto;
`;

const ModalImage = styled.img`
  max-width: 100%;
  max-height: 60vh;
  object-fit: cover;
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
  width: 16px;
  height: 16px;
  // vertical-align: middle;
  filter: brightness(0) invert(1);
  align-items: center;
  justify-content: center;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 10px;
  right: 20px;
  font-size: 2rem;
  color: white;
  background: none;
  border: none;
  cursor: pointer;
`;
