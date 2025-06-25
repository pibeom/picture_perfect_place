"use client";

import Link from "next/link";
import styled from "styled-components";
import Image from "next/image";
import { useState } from "react";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <HeaderWrapper>
        <LogoWrapper>
          <Link href="/">
            <LogoImage src="/logo.png" alt="Logo" width={120} height={40} />
          </Link>
        </LogoWrapper>

        <Hamburger onClick={() => setOpen(!open)} aria-label="Toggle Menu">
          <span />
          <span />
          <span />
        </Hamburger>

        <Nav open={open}>
          <NavItem href="/" onClick={() => setOpen(false)}>
            Gallery
          </NavItem>
          <NavItem href="/photo-upload" onClick={() => setOpen(false)}>
            Photo Upload
          </NavItem>
          <NavItem
            as="a"
            href="https://workspace.google.com/intl/ko/products/forms/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            Questionnaire
          </NavItem>
          <NavItem href="/exhibition" onClick={() => setOpen(false)}>
            Exhibition Introduction
          </NavItem>
        </Nav>
      </HeaderWrapper>
    </>
  );
};

export default Header;

const HeaderWrapper = styled.header`
  width: 100%;
  height: 64px;
  background-color: white;
  border-bottom: 1px solid #ddd;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 30px;
  //   position: sticky;
  position: fixed;
  top: 0;
  z-index: 1000;
`;

const LogoWrapper = styled.div`
  display: flex;
  align-items: center;
`;

const Nav = styled.nav<{ open: boolean }>`
  display: flex;
  gap: 24px;

  @media (max-width: 768px) {
    position: absolute;
    top: 64px;
    left: 0;
    right: 0;
    background-color: white;
    flex-direction: column;
    align-items: center;
    padding: 16px 0;
    gap: 16px;
    border-bottom: 1px solid #ddd;
    display: ${({ open }) => (open ? "flex" : "none")};
  }
`;

const NavItem = styled(Link)`
  font-size: 16px;
  color: #333;
  text-decoration: none;
  font-weight: 500;

  &:hover {
    color: #0070f3;
  }
`;

const LogoImage = styled(Image)`
  height: auto;
`;

const Hamburger = styled.button`
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  flex-direction: column;
  gap: 4px;

  @media (max-width: 768px) {
    display: flex;
  }

  span {
    width: 24px;
    height: 2px;
    background-color: #333;
  }
`;
