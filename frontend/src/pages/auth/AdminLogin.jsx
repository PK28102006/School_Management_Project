import React, { useState } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FaArrowLeft, FaShieldAlt } from 'react-icons/fa';

import BackButton from "../../components/common/BackButton";

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--background) 0%, #e0e7ff 100%);
  padding: 20px;
  position: relative;
`;

const BackLink = styled(Link)`
  position: absolute;
  top: 30px;
  left: 30px;
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 14px;
  transition: all 0.2s ease;
  font-weight: 500;
  z-index: 20;

  &:hover {
    color: var(--text-primary);
    transform: translateX(-4px);
  }

  @media (max-width: 768px) {
    top: 20px;
    left: 20px;
    color: white; /* Visible against red header if overlap occurs, or keep dark if outside */
  }
`;

const LoginCard = styled.div`
  display: flex;
  width: 100%;
  max-width: 1000px; /* Changed from fixed 1000px */
  min-height: 600px; /* Changed from fixed height */
  background: var(--surface);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--border);

  @media (max-width: 900px) {
    flex-direction: column;
    height: auto;
    min-height: auto;
  }
`;

const LeftPanel = styled.div`
  flex: 1;
  background: linear-gradient(135deg, var(--admin-accent) 0%, #B91C1C 100%);
  padding: 60px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at top right, rgba(255,255,255,0.2) 0%, transparent 60%);
  }

  @media (max-width: 900px) {
    padding: 40px 24px;
    align-items: center;
    text-align: center;
  }
`;

const RightPanel = styled.div`
  flex: 1;
  padding: 60px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: var(--surface);

  @media (max-width: 480px) {
    padding: 40px 24px;
  }
`;

const Title = styled.h2`
  font-size: 32px;
  color: white;
  margin-bottom: 16px;
  font-weight: 700;
  letter-spacing: -0.5px;
  z-index: 10;

  @media (max-width: 900px) {
    font-size: 28px;
  }
`;

const Description = styled.p`
  color: rgba(255, 255, 255, 0.9);
  font-size: 16px;
  line-height: 1.6;
  margin-bottom: 40px;
  z-index: 10;
  
  @media (max-width: 900px) {
    font-size: 15px;
    margin-bottom: 30px;
  }
`;

const IconWrapper = styled.div`
  width: 120px;
  height: 120px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 56px;
  color: #ffffff;
  margin: 0 auto;
  margin-bottom: 24px;
  backdrop-filter: blur(10px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
  z-index: 10;

  @media (max-width: 900px) {
    width: 100px;
    height: 100px;
    font-size: 48px;
  }
`;

const RoleLabel = styled.p`
  text-align: center;
  color: white;
  font-weight: 600;
  font-size: 18px;
  z-index: 10;
`;

const PanelFooter = styled.p`
  position: absolute;
  bottom: 30px;
  left: 60px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 12px;
  z-index: 10;

  @media (max-width: 900px) {
    position: static;
    margin-top: 30px;
    text-align: center;
  }
`;

const FormTitle = styled.h3`
  font-size: 28px;
  color: var(--text-primary);
  margin-bottom: 8px;
  font-weight: 700;
  letter-spacing: -0.5px;
`;

const FormSubtitle = styled.p`
  color: var(--text-secondary);
  margin-bottom: 40px;
  font-size: 15px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  color: var(--text-secondary);
  font-size: 14px;
  font-weight: 600;
`;

const Input = styled.input`
  padding: 14px 16px;
  background: var(--background);
  border: 1px solid var(--border);
  border-radius: 12px;
  color: var(--text-primary);
  font-size: 15px;
  transition: all 0.2s ease;

  &:focus {
    outline: none;
    border-color: var(--admin-accent);
    box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.1);
    background: var(--surface);
  }

  &::placeholder {
    color: var(--text-secondary);
  }
`;

const Button = styled.button`
  background: linear-gradient(to right, var(--admin-accent), #d97706); /* Keeping the amber/red mix or could switch to pure red. Let's start with admin accent gradient */
  background: var(--admin-accent);
  color: white;
  padding: 16px;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 8px;
  transition: all 0.2s ease;
  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.2);

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 8px 16px rgba(239, 68, 68, 0.3);
    filter: brightness(1.1);
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
  }
`;

const ErrorMessage = styled.div`
  color: var(--error);
  background: #fef2f2;
  padding: 14px;
  border-radius: 12px;
  margin-bottom: 24px;
  font-size: 14px;
  text-align: center;
  border: 1px solid #fecaca;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
`;

const AdminLogin = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email: formData.email,
        password: formData.password
      });
      login(response.data);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <BackButton to="/" />
      
      <LoginCard>
        <LeftPanel>
          <Title>Admin Portal</Title>
          <Description>
            Secure access for school administration and management systems.
          </Description>
          
          <div style={{ textAlign: 'center', marginTop: '40px', zIndex: 10 }}>
            <IconWrapper>
              <FaShieldAlt />
            </IconWrapper>
            <RoleLabel>System Administrator</RoleLabel>
          </div>

          <PanelFooter>
            Authorized personnel only. Activities monitored.
          </PanelFooter>
        </LeftPanel>

        <RightPanel>
          <FormTitle>Admin Login</FormTitle>
          <FormSubtitle>Please enter your credentials to continue.</FormSubtitle>

          {error && <ErrorMessage>{error}</ErrorMessage>}

          <Form onSubmit={handleSubmit}>
            <FormGroup>
              <Label>Email Address</Label>
              <Input 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange} 
                placeholder="admin@school.com"
                required 
              />
            </FormGroup>

            <FormGroup>
              <Label>Password</Label>
              <Input 
                type="password" 
                name="password" 
                value={formData.password} 
                onChange={handleChange} 
                placeholder="••••••••"
                required 
              />
            </FormGroup>

            <Button type="submit" disabled={loading}>
              {loading ? 'Authenticating...' : 'Access Dashboard'}
            </Button>
          </Form>
        </RightPanel>
      </LoginCard>
    </Container>
  );
};

export default AdminLogin;
