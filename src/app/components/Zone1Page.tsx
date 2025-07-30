"use client";

import React from "react";
import styled from "styled-components";
import QuizCard from "./QuizCard";

const Zone1Page = () => {
  return (
    <Wrapper>
      {/* <Title>전시소개</Title> */}
      <QuizCard
        backgroundImage="/q1.png"
        Aimage="/aimg1.png"
        correctAnswer="O"
        onCorrect={() => console.log(" 정답입니다!")}
        onWrong={() => console.log(" 오답입니다.")}
      />
    </Wrapper>
  );
};

export default Zone1Page;

const Wrapper = styled.div`
  padding-top: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  flex-direction: column;
`;
