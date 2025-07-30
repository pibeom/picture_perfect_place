import styled from "styled-components";

interface Props {
  onClose: () => void;
  image: string;
  closeButtonImage: string;
}

const WrongModal = ({ onClose, image, closeButtonImage }: Props) => {
  return (
    <Overlay onClick={onClose}>
      <ModalBox onClick={(e) => e.stopPropagation()}>
        <ImageWrapper>
          <WrongImage src={image} alt="오답 이미지" />
          <CloseButton
            src={closeButtonImage}
            alt="닫기 버튼"
            onClick={onClose}
          />
        </ImageWrapper>
      </ModalBox>
    </Overlay>
  );
};

export default WrongModal;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 0, 0, 0.3);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
`;

const ModalBox = styled.div`
  background: transparent;
  border-radius: 1rem;
  text-align: center;
`;

const ImageWrapper = styled.div`
  position: relative;
  display: inline-block;
`;

const WrongImage = styled.img`
  max-width: 100vw;
  max-height: 100vh;
  object-fit: contain;
  display: block;
`;

const CloseButton = styled.img`
  position: absolute;
  bottom: 16%;
  left: 50%;
  transform: translateX(-50%);
  width: 250px;
  height: auto;
  cursor: pointer;

  &:hover {
    transform: translateX(-50%) scale(1.05);
  }
`;
