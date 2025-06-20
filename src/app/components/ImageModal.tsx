"use client";

import styled from "styled-components";

type ImageModalProps = {
  image: string;
  onClose: () => void;
};

const ImageModal: React.FC<ImageModalProps> = ({ image, onClose }) => {
  return (
    <Overlay onClick={onClose}>
      <CloseButton onClick={onClose}>&times;</CloseButton>
      <ModalImage src={`/images/${image}`} alt="Modal" />
    </Overlay>
  );
};

export default ImageModal;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ModalImage = styled.img`
  max-width: 90%;
  max-height: 60%;
  // border-radius: 8px;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 20px;
  right: 30px;
  font-size: 2rem;
  color: white;
  background: none;
  border: none;
  cursor: pointer;
`;
