import React, { useState } from "react";
import styled from "styled-components";
import Button from "./Button";
import TextInput from "./TextInput";
import { UserSignIn } from "../Api";
import { useDispatch } from "react-redux";
import { loginSuccess } from '../redux/reducers/UserSlice';
import { openSnackbar } from '../redux/reducers/SnackbarSlice';
import { useNavigate } from "react-router-dom";

const Container = styled.div`
  width: 100%;
  max-width:500px;
  display: flex;
  flex-direction: column;
  gap: 36px;
`;
const Title = styled.div`
  font-size: 30px;
  font-weight: 800;
  color: ${({theme}) => theme.primary};
`;
const Span = styled.div`
  font-size: 16px;
  font-weight: 400;
  color: ${({theme}) => theme.text_primary + 90};
`;
const TextButton = styled.div`
  width: 100%;
  text-align: end;
  color: ${({theme}) => theme.primary};
  cursor: pointer;
  font-size:14px;
  transition: all 0.3s ease;
  font-weight: 500;
  &:hover {
    color: ${({theme}) => theme.primary}
  }
`;

const SignIn = ({ setOpenAuth }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const validateInputs = () => {
    if (!email || !password) {
      dispatch(openSnackbar({ message: "Please fill in all fields", severity: "error" }));
      return false;
    }
    return true;
  };

  const handleSignIn = async () => {
    if (!validateInputs()) return;
    setLoading(true);
    try {
      const res = await UserSignIn({ email, password });
      dispatch(loginSuccess(res.data)); // expects { user, token }
      dispatch(openSnackbar({ message: "Login successful", severity: "success" }));
      setOpenAuth(false);
      navigate("/"); // redirect to home
    } catch (err) {
      dispatch(openSnackbar({ 
        message: err?.response?.data?.message || "Invalid Credentials", 
        severity: "error" 
      }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <div>
        <Title>Welcome to Foodeli</Title>
        <Span>please login with your details here</Span>
      </div>
      <div style={{ display: "flex", gap: "20px", flexDirection: "column" }}>
        <TextInput
          label="Email address"
          placeholder="Enter your email address"
          value={email}
          handelChange={(e) => setEmail(e.target.value)}
        />
        <TextInput
          label="Password"
          placeholder="Enter your password"
          password
          value={password}
          handelChange={(e) => setPassword(e.target.value)}
        />
        <TextButton>Forgot Password?</TextButton>
        <Button text="Sign In" onClick={handleSignIn} isLoading={loading} />
      </div>
    </Container>
  );
};

export default SignIn;