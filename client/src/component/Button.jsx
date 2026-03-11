import { CircularProgress } from "@mui/material";
import React from "react";
import styled from "styled-components";

// Yahan sab props ke aage $ lagaya hai taake DOM warnings khatam ho jayein
const StyledButton = styled.div`
  border-radius: 10px;
  color: white;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: min-content;
  padding: 16px 26px;
  box-shadow: 1px 20px 35px 0px ${({ theme }) => theme.primary + 40};
  border: 1px solid ${({ theme }) => theme.primary};

  @media (max-width: 600px) {
    padding: 8px 12px;
  }

  /* Type logic */
  background: ${({ $type, theme }) => ($type === "secondary" ? theme.secondary : theme.primary)};
  border: 1px solid ${({ $type, theme }) => ($type === "secondary" ? theme.secondary : theme.primary)};

  /* Disabled & Loading state */
  ${({ $isDisabled, $isLoading }) =>
    ($isDisabled || $isLoading) &&
    `
    opacity: 0.8;
    cursor: not-allowed;
  `}

  /* Flex logic */
  ${({ $flex }) => $flex && `flex: 1;`}

  /* Small logic */
  ${({ $small }) => $small && `padding: 10px 28px;`}

  /* Outlined logic */
  ${({ $outlined, theme }) =>
    $outlined &&
    `
    background: transparent;
    color: ${theme.primary};
    box-shadow: none;
  `}

  /* Full width logic */
  ${({ $full }) => $full && `width: 100%;`}
`;

const CustomButton = ({
  text,
  isLoading,
  isDisabled,
  rightIcon,
  leftIcon,
  type,
  onClick,
  flex,
  small,
  outlined,
  full,
}) => {
  return (
    <StyledButton
      // Click tabhi chalega jab loading ya disabled na ho
      onClick={() => !isDisabled && !isLoading && onClick && onClick()}
      // Props ke aage $ lagaya hai (Transient Props)
      $isDisabled={isDisabled}
      $type={type}
      $isLoading={isLoading}
      $flex={flex}
      $small={small}
      $outlined={outlined}
      $full={full}
    >
      {isLoading && (
        <CircularProgress
          style={{ width: "18px", height: "18px", color: "inherit" }}
        />
      )}
      {leftIcon}
      {text}
      {isLoading && <> . . .</>}
      {rightIcon}
    </StyledButton>
  );
};

export default CustomButton;