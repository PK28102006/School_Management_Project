import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/common/DashboardLayout";
import { studentAPI } from "../../services/api";
import {
  FiHome,
  FiBook,
  FiCalendar,
  FiClipboard,
  FiBell,
  FiClock,
  FiCheckCircle,
  FiAlertCircle
} from "react-icons/fi";

const PageHeader = styled.div`
  margin-bottom: 30px;
`;

const PageTitle = styled.h1`
  font-size: 28px;
  font-weight: 800;
  color: #1e293b;
  margin-bottom: 8px;
`;

const PageSubtitle = styled.p`
  color: #64748b;
  font-size: 14px;
`;

const AssignmentGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
`;

const AssignmentCard = styled.div`
  background: white;
  border-radius: 20px;
  padding: 24px;
  border: 1px solid #f1f5f9;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  transition: all 0.2s;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  }
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
`;

const SubjectBadge = styled.span`
  background: #eff6ff;
  color: #2563eb;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
`;

const StatusBadge = styled.span`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;
  
  ${props => {
    switch(props.$status) {
      case 'Submitted':
        return `
          background: #ecfdf5;
          color: #10b981;
        `;
      case 'Pending':
        return `
          background: #fffbeb;
          color: #f59e0b;
        `;
      case 'Overdue':
        return `
          background: #fef2f2;
          color: #ef4444;
        `;
      default:
        return `
          background: #f1f5f9;
          color: #64748b;
        `;
    }
  }}
`;

const AssignmentTitle = styled.h3`
  margin: 0 0 8px 0;
  color: #1e293b;
  font-size: 18px;
  font-weight: 700;
`;

const AssignmentDescription = styled.p`
  color: #64748b;
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 20px;
  flex: 1;
`;

const MetaRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
  font-size: 13px;
  color: #64748b;
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

const ActionButton = styled.button`
  width: 100%;
  padding: 12px;
  border-radius: 12px;
  border: none;
  background: #2563eb;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #1d4ed8;
  }

  &:disabled {
    background: #cbd5e1;
    cursor: not-allowed;
  }
`;

const LoadingState = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
  color: #64748b;
`;

const StudentAssignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      const response = await studentAPI.getAssignments();
      setAssignments(response.data || []);
    } catch (error) {
      console.error("Error fetching assignments:", error);
    } finally {
      setLoading(false);
    }
  };

  const sidebarItems = [
    { label: "Dashboard", path: "/student/dashboard", icon: <FiHome />, onClick: () => navigate("/student/dashboard") },
    { label: "My Courses", path: "/student/courses", icon: <FiBook />, onClick: () => navigate("/student/courses") },
    { label: "Attendance", path: "/student/attendance", icon: <FiCalendar />, onClick: () => navigate("/student/attendance") },
    { label: "Assignments", path: "/student/assignments", icon: <FiClipboard />, onClick: () => navigate("/student/assignments") },
    { label: "Notices", path: "/student/messages", icon: <FiBell />, onClick: () => navigate("/student/messages") },
  ];

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Submitted': return <FiCheckCircle />;
      case 'Overdue': return <FiAlertCircle />;
      default: return <FiClock />;
    }
  };

  return (
    <DashboardLayout role="student" sidebarItems={sidebarItems}>
      <div style={{ padding: '0 10px' }}>
        <PageHeader>
          <PageTitle>Assignments</PageTitle>
          <PageSubtitle>View and submit your course assignments</PageSubtitle>
        </PageHeader>

        {loading ? (
          <LoadingState>Loading assignments...</LoadingState>
        ) : assignments.length > 0 ? (
          <AssignmentGrid>
            {assignments.map((assignment) => (
              <AssignmentCard key={assignment._id || assignment.id}>
                <CardHeader>
                  <SubjectBadge>{assignment.subject || "General"}</SubjectBadge>
                  <StatusBadge $status={assignment.status || "Pending"}>
                    {getStatusIcon(assignment.status || "Pending")}
                    {assignment.status || "Pending"}
                  </StatusBadge>
                </CardHeader>
                
                <AssignmentTitle>{assignment.title}</AssignmentTitle>
                <AssignmentDescription>
                  {assignment.description || "No description provided."}
                </AssignmentDescription>

                <MetaRow>
                  <MetaItem>
                    <FiCalendar />
                    Due: {new Date(assignment.deadline).toLocaleDateString()}
                  </MetaItem>
                </MetaRow>

                <ActionButton disabled={assignment.status === 'Submitted'}>
                  {assignment.status === 'Submitted' ? 'Submitted' : 'View Details'}
                </ActionButton>
              </AssignmentCard>
            ))}
          </AssignmentGrid>
        ) : (
           <div style={{ textAlign: 'center', padding: '40px', color: '#64748b', background: 'white', borderRadius: '20px' }}>
             <h3>No assignments found</h3>
             <p>You're all caught up!</p>
           </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default StudentAssignments;
