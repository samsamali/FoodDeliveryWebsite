import React, { useState } from "react";
import { Avatar } from "@mui/material";
import styled from "styled-components";
import { Link as LinkR, NavLink as NavLinkR } from "react-router-dom";
import LogoImg from "../utils/images/Logo.png";
import Button from "./Button";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/reducers/UserSlice";
import SearchRounded from "@mui/icons-material/SearchRounded";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import ShoppingCartOutlined from "@mui/icons-material/ShoppingCartOutlined";
import MenuRounded from "@mui/icons-material/MenuRounded";

// Replace this:
const TextButton = styled.div`
  cursor: pointer;
`;

// With this:
const LogoutButton = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;
  cursor: pointer;
  padding: 8px 12px;
  font-size: 16px;
  z-index: 100;
  position: relative;
  &:hover {
    color: ${({ theme }) => theme.primary};
  }
`;

const Nav = styled.div`
  background-color: ${({ theme }) => theme.bg};
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  top: 0;
  position: sticky;
  z-index: 10;
  color: white;
`;

const NavContainer = styled.div`
  width: 100%;
  max-width: 1400px;
  padding: 0 24px;
  gap: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const NavLogo = styled(LinkR)`
  display: flex;
  align-items: center;
  text-decoration: none;
  color: inherit;
`;

const Logo = styled.img`
  height: 34px;
`;

const NavItems = styled.ul`
  display: flex;
  align-items: center;
  gap: 32px;
  list-style: none;

  @media screen and (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled(NavLinkR)`
  display: flex;
  align-items: center;
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;
  cursor: pointer;
  transition: 0.3s;
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.primary};
  }

  &.active {
    color: ${({ theme }) => theme.primary};
    border-bottom: 2px solid ${({ theme }) => theme.primary};
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 28px;
  align-items: center;

  @media screen and (max-width: 768px) {
    display: none;
  }
`;

const MobileIcon = styled.div`
  color: ${({ theme }) => theme.text_primary};
  display: none;

  @media screen and (max-width: 768px) {
    display: flex;
    align-items: center;
    cursor: pointer;
  }
`;

const MobileIcons = styled.div`
  color: ${({ theme }) => theme.text_primary};
  display: none;

  @media screen and (max-width: 768px) {
    display: flex;
    align-items: center;
    gap: 16px;
  }
`;

const MobileMenu = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  width: 80%;
  padding: 20px;
  background: gray;
  position: absolute;
  top: 80px;
  right: 0;
  border-radius: 0 0 20px 20px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  transform: ${({ isOpen }) =>
    isOpen ? "translateY(0)" : "translateY(-100%)"};
  opacity: ${({ isOpen }) => (isOpen ? "1" : "0")};
  transition: all 0.3s ease-in-out;
  z-index: 1000;
`;


const Navbar = ({ openAuth, setOpenAuth }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { currentUser } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    setIsOpen(false);
  };

  return (
    <Nav>
      <NavContainer>
        <MobileIcon onClick={() => setIsOpen(!isOpen)}>
          <MenuRounded sx={{ color: "inherit" }} />
        </MobileIcon>

        <NavLogo to="/">
          <Logo src={LogoImg} alt="logo" />
        </NavLogo>

        <MobileIcons>
          <NavLink to="/search">
            <SearchRounded sx={{ color: "inherit", fontSize: "30px" }} />
          </NavLink>
          <NavLink to="/favorite">
            <FavoriteBorder sx={{ color: "inherit", fontSize: "28px" }} />
          </NavLink>
          <NavLink to="/cart">
            <ShoppingCartOutlined sx={{ color: "inherit", fontSize: "28px" }} />
          </NavLink>
          {currentUser && (
            <Avatar src={currentUser?.img}>{currentUser?.name}</Avatar>
          )}
        </MobileIcons>

        <NavItems>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/dishes">Dishes</NavLink>
          <NavLink to="/order">Orders</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/favorite">favorite</NavLink>
            <NavLink to="/documentation">Documentation</NavLink>
        </NavItems>

        {isOpen && (
          <MobileMenu isOpen={isOpen}>
            <NavLink to="/" onClick={() => setIsOpen(false)}>Home</NavLink>
            <NavLink to="/dishes" onClick={() => setIsOpen(false)}>Dishes</NavLink>
            <NavLink to="/order" onClick={() => setIsOpen(false)}>Orders</NavLink>
            <NavLink to="/contact" onClick={() => setIsOpen(false)}>Contact</NavLink>
            <NavLink to="/documentation" onClick={() => setIsOpen(false)}> Documentation</NavLink>
            <NavLink to="/favorite" onClick={() => setIsOpen(false)}>Favourites</NavLink>
            <NavLink to="/cart" onClick={() => setIsOpen(false)}>Cart</NavLink>
            {currentUser ? (
              <LogoutButton onClick={handleLogout}>Logout</LogoutButton>
            ) : (
              <div style={{ display: "flex", gap: "12px" }}>
                <Button text="Sign Up" small onClick={() => setOpenAuth(true)} />
                <Button text="Sign In" small onClick={() => setOpenAuth(true)} />
              </div>
            )}
          </MobileMenu>
        )}

        <ButtonContainer>
          <NavLink to="/search">
            <SearchRounded sx={{ color: "inherit", fontSize: "28px" }} />
          </NavLink>
          <NavLink to="/favorite">
            <FavoriteBorder sx={{ color: "inherit", fontSize: "28px" }} />
          </NavLink>
          <NavLink to="/cart">
            <ShoppingCartOutlined sx={{ color: "inherit", fontSize: "28px" }} />
          </NavLink>
          {currentUser ? (
            <>
              <Avatar src={currentUser?.img}>{currentUser?.name}</Avatar>
              <LogoutButton onClick={handleLogout}>Logout</LogoutButton>
            </>
          ) : (
            <>
              <Button text="Sign Up" outlined small onClick={() => setOpenAuth(true)} />
              <Button text="Sign In" small onClick={() => setOpenAuth(true)} />
            </>
          )}
        </ButtonContainer>
      </NavContainer>
    </Nav>
  );
};

export default Navbar;