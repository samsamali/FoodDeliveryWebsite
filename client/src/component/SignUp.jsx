import React, { useState } from "react";
import styled from "styled-components";
import Button from "./Button";
import TextInput from "./TextInput";
import { UserSignUp } from "../Api";
import { useDispatch } from "react-redux";
import { loginSuccess } from '../redux/reducers/UserSlice';
import { openSnackbar } from '../redux/reducers/SnackbarSlice';
import { useNavigate } from "react-router-dom";

const Container = styled.div`
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 36px;
`;

const Title = styled.div`
  font-size: 30px;
  font-weight: 800;
  color: ${({ theme }) => theme.primary};
`;

const Span = styled.div`
  font-size: 16px;
  font-weight: 400;
  color: ${({ theme }) => theme.text_primary + 90};
`;

const SignUp = ({ setOpenAuth }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const validateInputs = () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      dispatch(openSnackbar({ message: "Please fill in all fields", severity: "error" }));
      return false;
    }
    return true;
  };

  const handleUserSignUp = async () => {
    if (!validateInputs()) return;
    setLoading(true);
    try {
      const res = await UserSignUp({ name, email, password });
      dispatch(loginSuccess(res.data));
      dispatch(openSnackbar({ message: "Signup successful", severity: "success" }));
      setOpenAuth(false);
      navigate("/");
    } catch (err) {
      dispatch(openSnackbar({ 
        message: err?.response?.data?.message || "Signup failed", 
        severity: "error" 
      }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <div>
        <Title>Create new account</Title>
        <Span>Please enter your details to create a new account</Span>
      </div>
      <div style={{ display: "flex", gap: "20px", flexDirection: "column" }}>
        <TextInput
          label="Full Name"
          placeholder="Enter your Full Name"
          value={name}
          handelChange={(e) => setName(e.target.value)}
        />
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
        <Button text="Sign Up" onClick={handleUserSignUp} isLoading={loading} />
      </div>
    </Container>
  );
};

export default SignUp;