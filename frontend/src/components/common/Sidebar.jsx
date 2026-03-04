import React from "react";
import styled from "styled-components";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { FiLogOut, FiUser } from "react-icons/fi";
import { FaSchool } from "react-icons/fa";

const SidebarContainer = styled.div`
  width: 100%;
  height: 100%;
  background: white;
  display: flex;
  flex-direction: column;
  padding: 24px;
  overflow-y: auto;
  /* Removed fixed positioning as it's now handled by the layout wrapper */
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
  background: ${(props) => props.$accentColor};
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 800;
  font-size: 20px;
  box-shadow: 0 4px 6px -1px ${(props) => props.$shadowColor};
`;

const BrandInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const BrandName = styled.h2`
  font-size: 16px;
  font-weight: 700;
  color: #1e293b;
  margin: 0;
`;

const BrandSubtitle = styled.span`
  font-size: 12px;
  color: #64748b;
`;

const NavList = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
`;

const NavItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 12px;
  color: ${(props) => (props.$isActive ? props.$accentColor : "#64748b")};
  background: ${(props) => (props.$isActive ? props.$activeBg : "transparent")};
  font-weight: ${(props) => (props.$isActive ? "600" : "500")};
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;

  &:hover {
    background: ${(props) => (props.$isActive ? props.$activeBg : "#f8fafc")};
    color: ${(props) => props.$accentColor};
    transform: translateX(4px);
  }

  &::after {
    content: '';
    position: absolute;
    right: 12px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${(props) => props.$accentColor};
    display: ${(props) => (props.$isActive ? "block" : "none")};
  }
`;

const Footer = styled.div`
  border-top: 1px solid #e2e8f0;
  padding-top: 24px;
  margin-top: auto;
`;

const ProfileCard = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #f8fafc;
  border-radius: 12px;
  margin-bottom: 12px;
  border: 1px solid #f1f5f9;
`;

const Avatar = styled.div`
  width: 36px;
  height: 36px;
  background: white;
  border: 1px solid ${(props) => props.$accentColor};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${(props) => props.$accentColor};
`;

const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const UserName = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
`;

const LogoutButton = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: none;
  border: none;
  color: #ef4444;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  padding: 10px;
  border-radius: 8px;
  transition: all 0.2s;

  &:hover {
    background: #fef2f2;
  }
`;

// Helper to tint color for active background (simplified approach)
// Since we have hex colors, we can hardcode some maps or use simple opacity if we switched to rgba.
// For now, I'll use a hardcoded mapping or just a very light gray mix if parsing is too complex without a library.
// Actually, I'll essentially make a "light" version of the key colors.
const getLightColor = (color) => {
    // Map known theme colors to their light matches
    const colorMap = {
        '#2563eb': '#eff6ff', // Blue -> Blue-50
        '#7c3aed': '#f5f3ff', // Violet -> Violet-50
        '#db2777': '#fdf2f8', // Pink -> Pink-50
        '#1e293b': '#f8fafc', // Slate -> Slate-50
    };
    return colorMap[color] || '#f3f4f6';
};

const Sidebar = ({ items, bgColor = "#2563eb" }) => {
  const { logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    navigate(path);
  };

  const lightBg = getLightColor(bgColor);

  return (
    <SidebarContainer>
      <Header>
        <LogoIcon $accentColor={bgColor} $shadowColor={`${bgColor}40`}>
          <FaSchool />
        </LogoIcon>
        <BrandInfo>
          <BrandName>Horizon School</BrandName>
          <BrandSubtitle>Portal Access</BrandSubtitle>
        </BrandInfo>
      </Header>

      <NavList>
        {items.map((item, index) => {
          const isActive = location.pathname === item.path;
          return (
            <NavItem 
                key={index} 
                onClick={() => handleNavigation(item.path)}
                $isActive={isActive}
                $accentColor={bgColor}
                $activeBg={lightBg}
            >
              <span style={{ fontSize: '20px' }}>{item.icon}</span>
              {item.label}
            </NavItem>
          );
        })}
      </NavList>

      <Footer>
        <ProfileCard>
            <Avatar $accentColor={bgColor}>
                <FiUser />
            </Avatar>
            <UserInfo>
                <UserName>User Profile</UserName>
                <BrandSubtitle>View Settings</BrandSubtitle>
            </UserInfo>
        </ProfileCard>
        <LogoutButton onClick={logout}>
          <FiLogOut />
          Logout
        </LogoutButton>
      </Footer>
    </SidebarContainer>
  );
};

export default Sidebar;
