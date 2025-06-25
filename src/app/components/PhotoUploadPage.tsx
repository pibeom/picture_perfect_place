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
      formData.append("file", selectedFile);

      // 실제 업로드 API 주소로 교체 필요
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setStatusMessage({ type: "success", message: "업로드 완료!" });
        setSelectedFile(null);
      } else {
        throw new Error("Upload failed");
      }
    } catch (error) {
      console.error(error);
      setStatusMessage({
        type: "error",
        message: "업로드 실패. 다시 시도하세요.",
      });
    }
  };

  // 메시지 자동 사라짐
  useEffect(() => {
    if (statusMessage) {
      const timer = setTimeout(() => setStatusMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [statusMessage]);

  return (
    <Wrapper>
      <Title>사진 업로드</Title>
      <UploadContainer
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={() => inputRef.current?.click()}
      >
        <PhotoIcon src="/photo_icon.png" alt="사진 아이콘" />
        <Desc1>Click or drag file to this area to upload</Desc1>
        <Desc2>
          Support for a single or bulk upload. Strictly prohibited from
          uploading company data or other banned files.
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
  padding-top: 80px;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  flex-direction: column;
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
  font-size: 20px;
  margin-bottom: 12px;
`;

const Desc1 = styled.p`
  font-size: 1rem;
  color: rgb(37, 36, 36);
  margin-bottom: 12px;
`;

const Desc2 = styled.p`
  font-size: 14px;
  color: rgb(112, 112, 112);
  margin-bottom: 12px;
`;

const FileInput = styled.input`
  display: none;
`;

const FileName = styled.p`
  font-size: 14px;
  color: #666;
  margin-bottom: 12px;
`;

const UploadButton = styled.button`
  margin-top: 12px;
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
