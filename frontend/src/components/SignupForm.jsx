import React, { useState ,useEffect} from "react";
import { useDispatch, useSelector } from "react-redux";
import { signupRequest,clearError  } from "../features/auth/authSlice";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";

const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #f4f6f8;
`;

const Card = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  width: 350px;
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 1.5rem;
  color: #333;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px 14px;
  margin-bottom: 1rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  outline: none;
  font-size: 14px;

  &:focus {
    border-color: #28a745;
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 10px 14px;
  background: #28a745;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  cursor: pointer;

  &:disabled {
    background: #a7e5b1;
    cursor: not-allowed;
  }
`;

const FooterText = styled.p`
  margin-top: 1rem;
  text-align: center;
  font-size: 14px;
`;

function SignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated } = useSelector((state) => state.auth);


  useEffect(() => {
    dispatch(clearError()); // clear previous error on mount
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(signupRequest({ name, email, password }));
  };

  if (isAuthenticated) {
    navigate("/");
  }

  return (
    <Container>
      <Card>
        <Title>Signup</Title>
        <form onSubmit={handleSubmit}>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
            required
          />
          <Input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            type="email"
            required
          />
          <Input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            type="password"
            required
          />
          <Button type="submit" disabled={loading}>
            {loading ? "Signing up..." : "Signup"}
          </Button>
          {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
        </form>
        <FooterText>
          Already registered? <Link to="/login">Login</Link>
        </FooterText>
      </Card>
    </Container>
  );
}

export default SignupForm;
