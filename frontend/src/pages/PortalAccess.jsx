import React from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { FaGraduationCap, FaChalkboardTeacher, FaUsers } from "react-icons/fa";
import BackButton from "../components/common/BackButton";

const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, var(--background) 0%,white 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
`;

const PortalSection = styled.div`
  padding: 40px 20px;
  max-width: 1400px;
  margin: 0 auto;
  text-align: center;
`;

const PortalTitle = styled.h2`
  font-size: 48px;
  margin-bottom: 20px;
  font-weight: 700;
  color: var(--text-primary);

  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

const SectionText = styled.p`
  font-size: 18px;
  line-height: 1.8;
  color: var(--text-secondary);
  max-width: 800px;
  margin: 0 auto 40px;

  @media (max-width: 768px) {
    font-size: 16px;
    padding: 0 20px;
  }
`;

const RoleGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 40px;
  max-width: 1300px;
  margin: 0 auto;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 24px;
    padding: 0 10px;
  }
`;

const RoleCard = styled.div`
  background: var(--surface);
  border-radius: 20px;
  padding: 48px 32px;
  text-align: center;
  transition: all 0.3s ease;
  color: var(--text-primary);
  box-shadow: var(--shadow-md);
  border: 1px solid var(--border);

  &:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-lg);
  }

  @media (max-width: 768px) {
    padding: 32px 20px;
  }
`;

const RoleIcon = styled.div`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: ${(props) => props.$bgColor};
  margin: 0 auto 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40px;
  color: white;
  box-shadow: 0 8px 20px ${(props) => props.$bgColor}40;

  @media (max-width: 768px) {
    width: 80px;
    height: 80px;
    font-size: 32px;
    margin-bottom: 20px;
  }
`;

const RoleTitle = styled.h3`
  font-size: 28px;
  margin-bottom: 16px;
  color: var(--text-primary);
  font-weight: 700;

  @media (max-width: 768px) {
    font-size: 24px;
  }
`;

const RoleDescription = styled.p`
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 28px;
  font-size: 15px;

  @media (max-width: 768px) {
    margin-bottom: 20px;
  }
`;

const SelectButton = styled.button`
  background: ${(props) => props.$bgColor};
  color: white;
  border: none;
  padding: 14px 40px;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px ${(props) => props.$bgColor}60;
  }
`;

const PortalAccess = () => {
  const navigate = useNavigate();

  return (
    <Container>
      <BackButton to="/" label="Back to Home" />
      <PortalSection>
        <PortalTitle>Access Your Portal</PortalTitle>
        <SectionText>
          Choose your role to access the Horizon Public School management system
          and stay connected with your academic journey.
        </SectionText>
        <RoleGrid>
          <RoleCard>
            <RoleIcon $bgColor="var(--student-accent)">
              <FaGraduationCap />
            </RoleIcon>
            <RoleTitle>Student Portal</RoleTitle>
            <RoleDescription>
              Access your courses, assignments, and grades
            </RoleDescription>
            <SelectButton
              $bgColor="var(--student-accent)"
              onClick={() => navigate("/login/student")}
            >
              Access Portal
            </SelectButton>
          </RoleCard>

          <RoleCard>
            <RoleIcon $bgColor="var(--teacher-accent)">
              <FaChalkboardTeacher />
            </RoleIcon>
            <RoleTitle>Teacher Portal</RoleTitle>
            <RoleDescription>
              Manage classes, evaluate students, track performance
            </RoleDescription>
            <SelectButton
              $bgColor="var(--teacher-accent)"
              onClick={() => navigate("/login/teacher")}
            >
              Access Portal
            </SelectButton>
          </RoleCard>

          <RoleCard>
            <RoleIcon $bgColor="var(--parent-accent)">
              <FaUsers />
            </RoleIcon>
            <RoleTitle>Parent Portal</RoleTitle>
            <RoleDescription>
              Monitor your child's progress and communicate with teachers
            </RoleDescription>
            <SelectButton
              $bgColor="var(--parent-accent)"
              onClick={() => navigate("/login/parent")}
            >
              Access Portal
            </SelectButton>
          </RoleCard>
        </RoleGrid>
      </PortalSection>
    </Container>
  );
};

export default PortalAccess;
