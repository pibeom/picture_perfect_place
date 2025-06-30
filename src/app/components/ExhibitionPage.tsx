"use client";

import React from "react";
import styled from "styled-components";

const ExhibitionPage = () => {
  return (
    <Wrapper>
      {/* <Title>전시소개</Title> */}
      <Poster src="/poster.png" alt="사진 아이콘" />
    </Wrapper>
  );
};

export default ExhibitionPage;

const Wrapper = styled.div`
  padding-top: 80px;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  flex-direction: column;
`;

// const Title = styled.h2`
//   font-size: 20px;
//   margin-bottom: 12px;
// `;

const Poster = styled.img`
  max-width: 80%;
  max-height: 100%;
  // object-fit: contain;
  margin-bottom: 16px;
`;
