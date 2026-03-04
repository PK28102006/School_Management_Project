import React from 'react';
import styled from 'styled-components';
import { NavLink } from 'react-router-dom';
import { 
  FaHome, 
  FaUserGraduate, 
  FaChalkboardTeacher, 
  FaUserFriends,
  FaSchool, 
  FaBook, 
  FaBullhorn, 
  FaSignOutAlt 
} from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';

const SidebarContainer = styled.div`
  width: 100%;
  height: 100%;
  background: var(--surface);
  /* border-right: 1px solid var(--border); Handled by wrapper now */
  display: flex;
  flex-direction: column;
  padding: 24px;
  overflow-y: auto;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 40px;
  padding: 0 8px;
`;

const LogoIcon = styled.div`
  width: 40px;
  height: 40px;
  background: var(--admin-accent);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 20px;
`;

const BrandInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const BrandName = styled.h2`
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
`;

const BrandSubtitle = styled.span`
  font-size: 12px;
  color: var(--text-secondary);
`;

const NavList = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
`;

const NavItemLink = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  text-decoration: none;
  border-radius: 12px;
  color: var(--text-secondary);
  font-weight: 500;
  font-size: 14px;
  transition: all 0.2s ease;
  position: relative;

  &:hover {
    color: var(--admin-accent);
    background: var(--background);
  }

  &.active {
    background: #FEF2F2; /* Light red background */
    color: var(--admin-accent);

    /* Active Indicator Dot */
    &::after {
      content: '';
      position: absolute;
      right: 12px;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--admin-accent);
    }
  }
`;

const NavIcon = styled.span`
  font-size: 18px;
`;

const Footer = styled.div`
  border-top: 1px solid var(--border);
  padding-top: 24px;
  margin-top: auto;
`;

const ProfileCard = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: var(--background);
  border-radius: 12px;
  margin-bottom: 16px;
`;

const Avatar = styled.div`
  width: 36px;
  height: 36px;
  background: var(--admin-accent);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 14px;
`;

const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const UserName = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
`;

const UserRole = styled.span`
  font-size: 11px;
  color: var(--text-secondary);
`;

const LogoutButton = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: none;
  border: none;
  color: var(--error);
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  padding: 8px;
  transition: all 0.2s;

  &:hover {
    opacity: 0.8;
  }
`;

const AdminSidebar = () => {
  const { logout } = useAuth();

  return (
    <SidebarContainer>
      <Header>
        <LogoIcon>
          <FaSchool />
        </LogoIcon>
        <BrandInfo>
          <BrandName>Horizon School</BrandName>
          <BrandSubtitle>Admin Portal</BrandSubtitle>
        </BrandInfo>
      </Header>

      <NavList>
        <NavItemLink to="/admin/dashboard" end>
          <NavIcon><FaHome /></NavIcon>
          Dashboard
        </NavItemLink>
        <NavItemLink to="/admin/students">
          <NavIcon><FaUserGraduate /></NavIcon>
          Students
        </NavItemLink>
        <NavItemLink to="/admin/teachers">
          <NavIcon><FaChalkboardTeacher /></NavIcon>
          Teachers
        </NavItemLink>
        <NavItemLink to="/admin/parents">
          <NavIcon><FaUserFriends /></NavIcon>
          Parents
        </NavItemLink>
        <NavItemLink to="/admin/classes">
          <NavIcon><FaSchool /></NavIcon>
          Classes
        </NavItemLink>
        <NavItemLink to="/admin/subjects">
          <NavIcon><FaBook /></NavIcon>
          Subjects
        </NavItemLink>
        <NavItemLink to="/admin/announcements">
          <NavIcon><FaBullhorn /></NavIcon>
          Announcements
        </NavItemLink>
      </NavList>

      <Footer>
        <ProfileCard>
          <Avatar>A</Avatar>
          <UserInfo>
            <UserName>Admin</UserName>
            <UserRole>System Admin</UserRole>
          </UserInfo>
        </ProfileCard>
        
        <LogoutButton onClick={logout}>
          <FaSignOutAlt />
          Logout
        </LogoutButton>
      </Footer>
    </SidebarContainer>
  );
};

export default AdminSidebar;
