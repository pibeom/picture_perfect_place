"use client";

import React from "react";
import styled from "styled-components";

const Zone4Page = () => {
  return (
    <Wrapper>
      <Poster src="/004.png" alt="사진 아이콘" />
    </Wrapper>
  );
};

export default Zone4Page;

const Wrapper = styled.div`
  padding-top: 64px;
  display: flex;
  justify-content: start;
  align-items: center;
  min-height: 100vh;
  flex-direction: column;
`;

const Poster = styled.img`
  max-width: 100%;
  max-height: 100%;
  // object-fit: contain;
  margin-bottom: 16px;
`;
