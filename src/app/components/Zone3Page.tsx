"use client";

import React from "react";
import styled from "styled-components";

const Zone3Page = () => {
  return (
    <Wrapper>
      {/* <Title>전시소개</Title> */}
      <Poster src="/poster-zone3.png" alt="사진 아이콘" />
    </Wrapper>
  );
};

export default Zone3Page;

const Wrapper = styled.div`
  padding-top: 80px;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  flex-direction: column;
`;

// const Title = styled.h2`
//   font-size: 20px;
//   margin-bottom: 12px;
// `;

const Poster = styled.img`
  max-width: 100%;
  max-height: 100%;
  // object-fit: contain;
  margin-bottom: 16px;
`;
