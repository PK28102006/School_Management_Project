import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { 
  FiUsers, 
  FiBriefcase, 
  FiUser, 
  FiCheckCircle, 
  FiActivity, 
  FiBell,
  FiCalendar
} from "react-icons/fi";
import { FaBullhorn } from "react-icons/fa";
// Recharts temporarily removed due to rendering issue
import { adminAPI } from "../../services/api";
import DashboardLayout from "../../components/common/DashboardLayout";

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const WelcomeSection = styled.div`
  margin-bottom: 30px;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
`;

const Title = styled.h1`
  font-size: 32px;
  color: var(--text-primary);
  font-weight: 800;
  margin-bottom: 8px;
`;

const Subtitle = styled.p`
  color: var(--text-secondary);
  font-size: 16px;
  margin: 0;
`;

const DateBadge = styled.div`
  background: white;
  padding: 8px 16px;
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text-secondary);
  font-weight: 600;
  font-size: 14px;
  border: 1px solid var(--border);
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
  margin-bottom: 30px;
`;

const StatCard = styled.div`
  background: white;
  padding: 24px;
  border-radius: 20px;
  box-shadow: var(--shadow-sm);
  display: flex;
  align-items: center;
  transition: transform 0.2s, box-shadow 0.2s;
  border: 1px solid var(--border);

  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-md);
    border-color: var(--admin-accent);
  }
`;

const IconWrapper = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  margin-right: 20px;
  background: ${props => props.$bg || '#f1f5f9'};
  color: ${props => props.$color || '#64748b'};
  flex-shrink: 0;
`;

const StatInfo = styled.div`
  flex: 1;
`;

const StatLabel = styled.h3`
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 600;
  margin: 0 0 6px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const StatValue = styled.div`
  color: var(--text-primary);
  font-size: 28px;
  font-weight: 700;
  line-height: 1;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const SectionCard = styled.div`
  background: white;
  border-radius: 20px;
  padding: 24px;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border);
  height: 100%;
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;

  h3 {
    font-size: 18px;
    font-weight: 700;
    color: var(--text-primary);
    margin: 0;
    display: flex;
    align-items: center;
    gap: 10px;
  }
`;

const ActivityItem = styled.div`
  display: flex;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid var(--border);

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
  
  &:first-child {
    padding-top: 0;
  }
`;

const ActivityIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${props => props.bg || '#f1f5f9'};
  color: ${props => props.color || '#64748b'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
`;

const ActivityContent = styled.div`
  flex: 1;
  
  h4 {
    margin: 0 0 4px 0;
    font-size: 14px;
    font-weight: 600;
    color: var(--text-primary);
  }
  
  p {
    margin: 0;
    font-size: 13px;
    color: var(--text-secondary);
  }
  
  span {
    display: block;
    margin-top: 4px;
    font-size: 11px;
    color: #94a3b8;
  }
`;

const ActionButton = styled.button`
  width: 100%;
  padding: 12px;
  background: ${props => props.$primary ? 'var(--admin-accent)' : 'white'};
  color: ${props => props.$primary ? 'white' : 'var(--text-primary)'};
  border: ${props => props.$primary ? 'none' : '1px solid var(--border)'};
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 12px;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-sm);
  }
`;

// Mock Data for Charts
const attendanceData = [
  { name: 'Mon', students: 95, teachers: 98 },
  { name: 'Tue', students: 92, teachers: 96 },
  { name: 'Wed', students: 96, teachers: 100 },
  { name: 'Thu', students: 90, teachers: 95 },
  { name: 'Fri', students: 88, teachers: 95 },
];

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    totalParents: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await adminAPI.getDashboard();
      setStats(response.data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  return (
    <DashboardLayout role="admin">
      <Container>
        <WelcomeSection>
          <div>
            <Title>Dashboard Overview</Title>
            <Subtitle>Welcome back, Admin. Here's what's happening today.</Subtitle>
          </div>
          <DateBadge>
            <FiCalendar size={18} color="var(--admin-accent)" />
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </DateBadge>
        </WelcomeSection>

        <StatsGrid>
          <StatCard>
            <IconWrapper $bg="#fef2f2" $color="#ef4444">
              <FiUsers />
            </IconWrapper>
            <StatInfo>
              <StatLabel>Total Students</StatLabel>
              <StatValue>{stats.totalStudents}</StatValue>
            </StatInfo>
          </StatCard>

          <StatCard>
            <IconWrapper $bg="#fef2f2" $color="#ef4444">
              <FiBriefcase />
            </IconWrapper>
            <StatInfo>
              <StatLabel>Total Teachers</StatLabel>
              <StatValue>{stats.totalTeachers}</StatValue>
            </StatInfo>
          </StatCard>

          <StatCard>
            <IconWrapper $bg="#fef2f2" $color="#ef4444">
              <FiUser />
            </IconWrapper>
            <StatInfo>
              <StatLabel>Total Parents</StatLabel>
              <StatValue>{stats.totalParents}</StatValue>
            </StatInfo>
          </StatCard>

          <StatCard>
            <IconWrapper $bg="#fef2f2" $color="#ef4444">
              <FiCheckCircle />
            </IconWrapper>
            <StatInfo>
              <StatLabel>Attendance Rate</StatLabel>
              <StatValue>96%</StatValue>
            </StatInfo>
          </StatCard>
        </StatsGrid>

        <ContentGrid>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Chart Section - Temporarily Disabled */}
            <SectionCard>
              <CardHeader>
                <h3>
                  <FiActivity color="var(--admin-accent)" />
                  Weekly Attendance Overview
                </h3>
              </CardHeader>
              <div style={{ width: '100%', height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', borderRadius: '12px' }}>
                <p style={{ color: 'var(--text-secondary)' }}>Attendance Chart Loading...</p>
              </div>
            </SectionCard>

            {/* Quick Actions at Bottom of Main Column */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
               <SectionCard>
                  <CardHeader><h3>Quick Actions</h3></CardHeader>
                  <ActionButton $primary>
                    <FiUsers size={18} /> Enroll New Student
                  </ActionButton>
                  <ActionButton>
                    <FiBriefcase size={18} /> Add New Teacher
                  </ActionButton>
                  <ActionButton>
                    <FaBullhorn size={18} /> Post Announcement
                  </ActionButton>
               </SectionCard>
               
               <SectionCard>
                  <CardHeader>
                    <h3>System Status</h3>
                    <FiCheckCircle color="#16a34a" size={24} />
                  </CardHeader>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '20px' }}>
                    All internal systems are operational. The last automatic backup was completed successfully at 04:00 AM today.
                  </p>
                  <div style={{ display: 'flex', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                    <span>• Version 2.0.1</span>
                    <span>• Server uptime: 99.9%</span>
                  </div>
               </SectionCard>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Recent Activity Feed */}
            <SectionCard>
              <CardHeader>
                <h3>
                  <FiBell color="var(--admin-accent)" />
                  Recent Activity
                </h3>
              </CardHeader>
              
              <ActivityItem>
                <ActivityIcon bg="#fef2f2" color="#ef4444">
                  <FiUser />
                </ActivityIcon>
                <ActivityContent>
                  <h4>New Student Enrolled</h4>
                  <p>Alex Johnson joined Grade 10-A</p>
                  <span>2 hours ago</span>
                </ActivityContent>
              </ActivityItem>

              <ActivityItem>
                <ActivityIcon bg="#f0fdf4" color="#16a34a">
                  <FiBriefcase />
                </ActivityIcon>
                <ActivityContent>
                  <h4>Teacher Assigned</h4>
                  <p>Sarah Connor assigned to Math Dept</p>
                  <span>5 hours ago</span>
                </ActivityContent>
              </ActivityItem>

              <ActivityItem>
                <ActivityIcon bg="#eff6ff" color="#2563eb">
                  <FaBullhorn />
                </ActivityIcon>
                <ActivityContent>
                  <h4>Announcement Posted</h4>
                  <p>Holiday notice for next week</p>
                  <span>Yesterday</span>
                </ActivityContent>
              </ActivityItem>

              <ActivityItem>
                <ActivityIcon bg="#fff7ed" color="#ea580c">
                  <FiCalendar />
                </ActivityIcon>
                <ActivityContent>
                  <h4>Event Created</h4>
                  <p>Parent-Teacher meeting scheduled</p>
                  <span>2 days ago</span>
                </ActivityContent>
              </ActivityItem>
            </SectionCard>

            <SectionCard>
              <CardHeader>
                 <h3>School Calendar</h3>
              </CardHeader>
              {/* Simple Calendar Placeholder */}
              <div style={{ 
                background: '#f8fafc', 
                borderRadius: '12px', 
                padding: '16px', 
                textAlign: 'center',
                color: 'var(--text-secondary)',
                fontSize: '14px'
              }}>
                <div style={{ fontWeight: '700', color: 'var(--admin-accent)', fontSize: '24px', marginBottom: '4px' }}>
                  {new Date().getDate()}
                </div>
                <div>{new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</div>
                <div style={{ marginTop: '16px', fontSize: '12px' }}>No events for today</div>
              </div>
            </SectionCard>
          </div>
        </ContentGrid>
      </Container>
    </DashboardLayout>
  );
};

export default AdminDashboard;
