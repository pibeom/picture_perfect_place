"use client";

import { useState, useRef, useEffect } from "react";
import styled, { keyframes } from "styled-components";

const PhotoUploadPage = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error" | "uploading";
    message: string;
  } | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setStatusMessage({ type: "uploading", message: "업로드 중..." });

    try {
      const formData = new FormData();
      const sanitizedFileName = selectedFile.name.replace(/_/g, "");

      const sanitizedFile = new File([selectedFile], sanitizedFileName, {
        type: selectedFile.type,
        lastModified: selectedFile.lastModified,
      });

      formData.append("fileName", sanitizedFile);

      const response = await fetch("/upload.cfm", {
        method: "POST",
        body: formData,
      });

      const resultText = await response.text();

      if (response.ok && resultText.trim().toLowerCase().includes("success")) {
        setStatusMessage({ type: "success", message: "업로드 완료!" });
        setSelectedFile(null);
      } else {
        setStatusMessage({
          type: "error",
          message: "업로드 실패. 다시 시도하세요.",
        });
      }
    } catch (error) {
      console.error("업로드 중 오류:", error);
      setStatusMessage({
        type: "error",
        message: "업로드 실패 (네트워크 오류)",
      });
    }
  };

  useEffect(() => {
    if (statusMessage) {
      const timer = setTimeout(() => setStatusMessage(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [statusMessage]);

  return (
    <Wrapper>
      <Title>
        여러분의 멋진 순간을 함께 기록하고, 전시 콘텐츠에 반영하기 위해 사진을
        수집하고 있어요!
      </Title>
      <Policy>
        사진 업로드시 해당 이미지가 콘텐츠 구성 및 관람 경험에 활용될 수
        있습니다. <br /> ※ 수집된 정보는 본 행사 목적 외로 사용되지 않으며,
        개인정보처리방침에 따라 안전하게 관리됩니다.
      </Policy>
      <UploadContainer
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={() => inputRef.current?.click()}
      >
        <PhotoIcon src="/photo_icon.png" alt="사진 아이콘" />
        <Desc1>업로드 하려는 파일을 선택해 업로드 버튼을 눌러 주세요.</Desc1>
        <Desc2>
          단일 업로드를 지원합니다. 회사 데이터나 기타 금지된 파일의 업로드는
          엄격히 금지됩니다.
        </Desc2>
        <FileInput
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
        />
        {selectedFile && <FileName>{selectedFile.name}</FileName>}
      </UploadContainer>
      <UploadButton
        onClick={handleUpload}
        disabled={!selectedFile || statusMessage?.type === "uploading"}
      >
        업로드
      </UploadButton>

      {statusMessage && (
        <StatusToast type={statusMessage.type}>
          {statusMessage.message}
        </StatusToast>
      )}
    </Wrapper>
  );
};

export default PhotoUploadPage;

const Wrapper = styled.div`
  padding-top: 90px;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  flex-direction: column;
  text-align: center;
`;

const UploadContainer = styled.div`
  width: 90%;
  max-width: 400px;
  padding: 24px;
  background-color: #fff;
  border: 1px dashed #ddd;
  border-radius: 20px;
  text-align: center;
  background-color: rgb(247, 246, 246);
  cursor: pointer;

  &:hover {
    border-color: rgb(55, 135, 226);
  }
`;

const Title = styled.h2`
  width: 90%;
  max-width: 500px;
  font-size: 20px;
  margin-bottom: 20px;
  word-break: keep-all;
  color: rgb(1, 56, 129);

  @media (max-width: 600px) {
    font-size: 16px;
  }
`;

const Policy = styled.p`
  width: 90%;
  max-width: 600px;
  font-size: 13px;
  word-break: keep-all;
  margin-bottom: 20px;
  color: rgb(48, 48, 48);

  @media (max-width: 600px) {
    font-size: 10px;
  }
`;

const Desc1 = styled.p`
  font-size: 14px;
  color: rgb(37, 36, 36);
  margin-bottom: 12px;
  word-break: keep-all;

  @media (max-width: 600px) {
    font-size: 12px;
  }
`;

const Desc2 = styled.p`
  font-size: 14px;
  color: rgb(126, 126, 126);
  margin-bottom: 12px;
  word-break: keep-all;

  @media (max-width: 600px) {
    font-size: 12px;
  }
`;

const FileInput = styled.input`
  display: none;
`;

const FileName = styled.p`
  font-size: 14px;
  color: #3787e2;
  margin-bottom: 12px;
`;

const UploadButton = styled.button`
  margin-top: 20px;
  margin-bottom: 60px;
  // width: 200px;
  padding: 10px 20px;
  background-color: rgb(55, 135, 226);
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.2s;

  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
`;

const PhotoIcon = styled.img`
  max-width: 100%;
  max-height: 10vh;
  object-fit: contain;
  margin-bottom: 16px;
`;

const fadeInOut = keyframes`
  0% { opacity: 0; transform: translateY(-20px); }
  10%, 90% { opacity: 1; transform: translateY(0); }
  100% { opacity: 0; transform: translateY(-20px); }
`;

const StatusToast = styled.div<{ type: "success" | "error" | "uploading" }>`
  position: fixed;
  top: 80px;
  z-index: 9999;
  background-color: ${({ type }) =>
    type === "success" ? "#4caf50" : type === "error" ? "#f44336" : "#2196f3"};
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
  animation: ${fadeInOut} 3s ease forwards;
  font-weight: 500;
`;
