"use client";

import { useState } from "react";
import styled from "styled-components";
import AnswerModal from "./AnswerModal";
import WrongModal from "./WrongModal";

type QuizCardProps = {
  backgroundImage: string;
  Aimage: string;
  correctAnswer: "O" | "X";
  onCorrect?: () => void;
  onWrong?: () => void;
};

const QuizCard = ({
  backgroundImage,
  Aimage,
  correctAnswer,
  onCorrect,
  onWrong,
}: QuizCardProps) => {
  const [isAnswerModalOpen, setIsAnswerModalOpen] = useState(false);
  const [isWrongModalOpen, setIsWrongModalOpen] = useState(false);

  const handleAnswer = (choice: "O" | "X") => {
    if (choice === correctAnswer) {
      setIsAnswerModalOpen(true);
      onCorrect?.();
    } else {
      setIsWrongModalOpen(true);
      onWrong?.();
    }
  };

  return (
    <Wrapper>
      <Background style={{ backgroundImage: `url(${backgroundImage})` }} />
      <ButtonWrapper>
        <IconButton
          src="/btn-o.png"
          alt="O"
          onClick={() => handleAnswer("O")}
        />
        <IconButton
          src="/btn-x.png"
          alt="X"
          onClick={() => handleAnswer("X")}
        />
      </ButtonWrapper>

      {isAnswerModalOpen && (
        <AnswerModal
          Aimage={Aimage}
          onClose={() => setIsAnswerModalOpen(false)}
        />
      )}
      {isWrongModalOpen && (
        <WrongModal
          image="/wimg.png"
          closeButtonImage="btn-close.png"
          onClose={() => setIsWrongModalOpen(false)}
        />
      )}
    </Wrapper>
  );
};

export default QuizCard;

const Wrapper = styled.div`
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  margin: 0;
  padding: 0;
`;

const Background = styled.div`
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
  width: 100%;
  height: 100%;
`;

const ButtonWrapper = styled.div`
  position: absolute;
  bottom: 12%;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.1rem;
`;

const IconButton = styled.img`
  width: 170px;
  height: 170px;
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.1);
  }
`;
