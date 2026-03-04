import React, { useState } from 'react';
import styled from 'styled-components';
import Sidebar from './Sidebar';
import AdminSidebar from '../../pages/admin/AdminSidebar';
import Topbar from './Topbar';
import { FiMenu } from 'react-icons/fi';

const LayoutContainer = styled.div`
  display: flex;
  min-height: 100vh;
  position: relative;
`;

const MainContent = styled.main`
  flex: 1;
  margin-left: 250px;
  padding: 20px;
  background: #f5f5f5;
  transition: all 0.3s ease;
  min-height: 100vh;

  @media (max-width: 768px) {
    margin-left: 0;
    padding: 16px;
  }
`;

const MobileHeader = styled.div`
  display: none;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    display: flex;
  }
`;

const MenuButton = styled.button`
  background: white;
  border: none;
  padding: 8px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 1px 2px rgba(0,0,0,0.1);
  cursor: pointer;
`;

const SidebarWrapper = styled.div`
  width: 250px;
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
  z-index: 1000;
  background: white;
  transition: transform 0.3s ease;
  border-right: 1px solid #e2e8f0;

  @media (max-width: 768px) {
    transform: translateX(${props => props.$isOpen ? '0' : '-100%'});
    box-shadow: 4px 0 24px rgba(0,0,0,0.15); /* Add shadow for drawer effect */
  }
`;

const Overlay = styled.div`
  display: none;
  @media (max-width: 768px) {
    display: ${props => props.$isOpen ? 'block' : 'none'};
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0,0,0,0.5);
    z-index: 999;
  }
`;

const DashboardLayout = ({ children, role, sidebarItems, sidebarColor }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!isSidebarOpen);

  // Default colors based on role
  const getRoleColor = () => {
    if (sidebarColor) return sidebarColor;
    switch (role) {
      case 'student': return '#8B5CF6'; // Violet
      case 'teacher': return '#10B981'; // Emerald
      case 'parent': return '#F59E0B'; // Amber
      case 'admin': return '#EF4444'; // Red
      default: return '#1e293b';
    }
  };

  const themeColor = getRoleColor();

  const renderSidebar = () => {
    if (role === 'admin') {
      return <AdminSidebar />;
    }
    return <Sidebar items={sidebarItems} bgColor={themeColor} />;
  };

  return (
    <LayoutContainer>
      <Overlay $isOpen={isSidebarOpen} onClick={() => setSidebarOpen(false)} />
      
      <SidebarWrapper $isOpen={isSidebarOpen}>
        {renderSidebar()}
      </SidebarWrapper>

      <MainContent>


        {/* Topbar is typically part of the page in existing code, but let's standardize */}
        <Topbar accentColor={themeColor} onToggleSidebar={toggleSidebar} />
        
        {children}
      </MainContent>
    </LayoutContainer>
  );
};

export default DashboardLayout;
