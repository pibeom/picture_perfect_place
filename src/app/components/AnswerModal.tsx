import styled from "styled-components";

interface Props {
  onClose: () => void;
  Aimage: string;
}

const AnswerModal = ({ onClose, Aimage }: Props) => {
  return (
    <Overlay onClick={onClose}>
      <ModalBox onClick={(e) => e.stopPropagation()}>
        <AnswerImage src={Aimage} alt="정답 이미지" onClick={onClose} />
      </ModalBox>
    </Overlay>
  );
};

export default AnswerModal;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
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

const AnswerImage = styled.img`
  max-width: 100vw;
  max-height: 100vh;
  object-fit: contain;
  cursor: pointer;
`;
