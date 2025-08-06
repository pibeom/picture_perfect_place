"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styled from "styled-components";
import Image from "next/image";
import { useState } from "react";
import Logo from "../../../public/logo.png";

const Header = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const noHeaderPath = "/photo-contest";

  if (pathname === noHeaderPath) {
    return null;
  }

  return (
    <HeaderWrapper>
      <LogoWrapper>
        <Link href="/">
          <LogoImage src={Logo} alt="Logo" width={120} height={40} />
        </Link>
      </LogoWrapper>

      <Hamburger onClick={() => setOpen(!open)} aria-label="Toggle Menu">
        <span />
        <span />
        <span />
      </Hamburger>

      <Nav open={open}>
        <NavItem
          href="/"
          $active={pathname === "/"}
          onClick={() => setOpen(false)}
        >
          갤러리
        </NavItem>

        <NavItem
          href="/photo-upload"
          $active={pathname === "/photo-upload"}
          onClick={() => setOpen(false)}
        >
          사진 업로드
        </NavItem>

        {/* <NavExternal
          href="https://workspace.google.com/intl/ko/products/forms/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
        >
          설문지 작성
        </NavExternal> */}

        <NavItem
          href="/exhibition"
          $active={pathname === "/exhibition"}
          onClick={() => setOpen(false)}
        >
          전시소개
        </NavItem>
      </Nav>
    </HeaderWrapper>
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
  position: fixed;
  top: 0;
  z-index: 1000;
`;

const LogoWrapper = styled.div`
  display: flex;
  align-items: center;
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

const NavItem = styled(Link)<{ $active?: boolean }>`
  font-size: 16px;
  color: ${({ $active }) => ($active ? "#0070f3" : "#333")};
  text-decoration: none;
  font-weight: ${({ $active }) => ($active ? "700" : "500")};
  border-bottom: ${({ $active }) => ($active ? "2px solid #0070f3" : "none")};
  padding-bottom: 2px;

  &:hover {
    color: #0070f3;
  }
`;

// const NavExternal = styled.a`
//   font-size: 16px;
//   color: #333;
//   text-decoration: none;
//   font-weight: 500;

//   &:hover {
//     color: #0070f3;
//   }
// `;
