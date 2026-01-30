import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/common/DashboardLayout";
import { teacherAPI } from "../../services/api";
import {
  FiHome,
  FiUsers,
  FiClipboard,
  FiCalendar,
  FiMail,
} from "react-icons/fi";

const Form = styled.form`
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
`;

const FormGroup = styled.div`
  margin-bottom: 16px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
`;

const Select = styled.select`
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
`;

const Button = styled.button`
  background: #00b894;
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 14px;

  &:hover {
    background: #00a085;
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

const SummaryCard = styled.div`
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
  display: flex;
  justify-content: space-around;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
  }
`;

const SummaryItem = styled.div`
  text-align: center;

  .label {
    font-size: 14px;
    color: #666;
    margin-bottom: 5px;
  }

  .value {
    font-size: 32px;
    font-weight: bold;

    &.present {
      color: #00b894;
    }

    &.absent {
      color: #ef4444;
    }

    &.total {
      color: #3b82f6;
    }
  }
`;

const SubmitButtonContainer = styled.div`
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  margin-top: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
    text-align: center;
  }
`;

const StudentsTable = styled.table`
  width: 100%;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  margin-top: 20px;
  border-collapse: collapse;

  th,
  td {
    padding: 12px;
    text-align: left;
    border-bottom: 1px solid #eee;
  }

  th {
    background: #00b894;
    color: white;
  }

  /* Simple table responsive fix */
  @media (max-width: 768px) {
    display: block;
    overflow-x: auto;
    white-space: nowrap;
  }
`;

const StatusButton = styled.button`
  padding: 8px 16px;
  border: 2px solid transparent;
  border-radius: 6px;
  cursor: pointer;
  margin: 0 4px;
  font-size: 13px;
  font-weight: bold;
  transition: all 0.2s ease;

  &.present {
    background: #e8f5f1;
    color: #00b894;
    border-color: #00b894;

    &.active {
      background: #00b894;
      color: white;
    }
  }

  &.absent {
    background: #fee;
    color: #ef4444;
    border-color: #ef4444;

    &.active {
      background: #ef4444;
      color: white;
    }
  }

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
`;

const TeacherAttendance = () => {
  const [attendanceData, setAttendanceData] = useState({
    date: new Date().toISOString().split("T")[0],
    classId: "",
    subject: "",
  });
  const [students, setStudents] = useState([]);
  const [studentAttendance, setStudentAttendance] = useState({});
  const [showStudents, setShowStudents] = useState(false);
  const [assignedClasses, setAssignedClasses] = useState([]);
  const [assignedSubjects, setAssignedSubjects] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAssignedClasses();
  }, []);

  const fetchAssignedClasses = async () => {
    console.log("TeacherAttendance: fetchAssignedClasses started");
    try {
      const response = await teacherAPI.getAssignedClasses();
      setAssignedClasses(response.data.classes || []);
      setAssignedSubjects(response.data.subjects || []);
    } catch (error) {
      console.error("Error fetching assigned classes:", error);
    }
  };

  const fetchStudents = async (classId) => {
    console.log("TeacherAttendance: fetchStudents called with classId:", classId);
    try {
      const response = await teacherAPI.getStudents(classId);
      setStudents(response.data || []);
      const initialAttendance = {};
      (response.data || []).forEach((student) => {
        initialAttendance[student._id] = "present";
      });
      setStudentAttendance(initialAttendance);
      setShowStudents(true);
    } catch (error) {
      console.error("Error fetching students:", error);
      setStudents([]);
      setShowStudents(false);
    }
  };

  const handleClassChange = (classId) => {
    setAttendanceData({ ...attendanceData, classId });
    if (classId) {
      fetchStudents(classId);
    } else {
      setShowStudents(false);
    }
  };

  const handleAttendanceChange = (studentId, status) => {
    setStudentAttendance({
      ...studentAttendance,
      [studentId]: status,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("TeacherAttendance: handleSubmit triggered");
    if (!showStudents) {
      alert("Please select a class first");
      return;
    }

    try {
      const attendanceArray = Object.entries(studentAttendance).map(
        ([studentId, status]) => ({
          studentId,
          status,
        })
      );

      const payload = {
        ...attendanceData,
        attendanceData: attendanceArray,
      };
      
      console.log("Submitting Attendance Payload:", payload);

      await teacherAPI.markAttendance(payload);
      alert("Attendance marked successfully!");
    } catch (error) {
      console.error("Error marking attendance:", error);
      alert("Error marking attendance");
    }
  };

  const sidebarItems = [
    { label: "Dashboard", path: "/teacher/dashboard", icon: <FiHome />, onClick: () => navigate("/teacher/dashboard") },
    { label: "Class Management", path: "/teacher/classes", icon: <FiUsers />, onClick: () => navigate("/teacher/classes") },
    { label: "Attendance", path: "/teacher/attendance", icon: <FiCalendar />, onClick: () => navigate("/teacher/attendance") },
    { label: "Assignments", path: "/teacher/assignments", icon: <FiClipboard />, onClick: () => navigate("/teacher/assignments") },
    { label: "Messages", path: "/teacher/messages", icon: <FiMail />, onClick: () => navigate("/teacher/messages") },
  ];

  const getPresentCount = () => {
    return Object.values(studentAttendance).filter(
      (status) => status === "present"
    ).length;
  };

  const getAbsentCount = () => {
    return Object.values(studentAttendance).filter(
      (status) => status === "absent"
    ).length;
  };

  return (
    <DashboardLayout role="teacher" sidebarItems={sidebarItems} sidebarColor="#00b894">
      <h1>Mark Attendance</h1>
      <Form onSubmit={handleSubmit}>
        <FormGroup>
          <Label>Date</Label>
          <Input
            type="date"
            value={attendanceData.date}
            onChange={(e) =>
              setAttendanceData({ ...attendanceData, date: e.target.value })
            }
            required
          />
        </FormGroup>
        <FormGroup>
          <Label>Class</Label>
          <Select
            value={attendanceData.classId}
            onChange={(e) => handleClassChange(e.target.value)}
            required
          >
            <option value="">Select Class</option>
            {assignedClasses.map((cls) => (
              <option key={cls._id} value={cls._id}>
                {cls.name} - {cls.section}
              </option>
            ))}
          </Select>
        </FormGroup>
        <FormGroup>
          <Label>Subject</Label>
          <Select
            value={attendanceData.subject}
            onChange={(e) =>
              setAttendanceData({
                ...attendanceData,
                subject: e.target.value,
              })
            }
            required
          >
            <option value="">Select Subject</option>
            {assignedSubjects.map((subject) => (
              <option key={subject._id} value={subject.name}>
                {subject.name} ({subject.code})
              </option>
            ))}
          </Select>
        </FormGroup>
      </Form>

      {showStudents && (
        <>
          <SummaryCard>
            <SummaryItem>
              <div className="label">Total Students</div>
              <div className="value total">{students.length}</div>
            </SummaryItem>
            <SummaryItem>
              <div className="label">Present</div>
              <div className="value present">{getPresentCount()}</div>
            </SummaryItem>
            <SummaryItem>
              <div className="label">Absent</div>
              <div className="value absent">{getAbsentCount()}</div>
            </SummaryItem>
          </SummaryCard>

          <StudentsTable>
            <thead>
              <tr>
                <th>Roll No.</th>
                <th>Student Name</th>
                <th>Attendance Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id}>
                  <td>{student.rollNumber}</td>
                  <td>{student.userId?.name || "N/A"}</td>
                  <td>
                    <StatusButton
                      className={
                        studentAttendance[student._id] === "present"
                          ? "present active"
                          : "present"
                      }
                      onClick={() =>
                        handleAttendanceChange(student._id, "present")
                      }
                    >
                      Present
                    </StatusButton>
                    <StatusButton
                      className={
                        studentAttendance[student._id] === "absent"
                          ? "absent active"
                          : "absent"
                      }
                      onClick={() =>
                        handleAttendanceChange(student._id, "absent")
                      }
                    >
                      Absent
                    </StatusButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </StudentsTable>

          <SubmitButtonContainer>
            <div>
              <strong>{students.length}</strong> students •
              <span
                style={{
                  color: "#00b894",
                  fontWeight: "bold",
                  margin: "0 8px",
                }}
              >
                {getPresentCount()} Present
              </span>{" "}
              •
              <span
                style={{
                  color: "#ef4444",
                  fontWeight: "bold",
                  marginLeft: "8px",
                }}
              >
                {getAbsentCount()} Absent
              </span>
            </div>
            <Button onClick={handleSubmit}>Submit Attendance</Button>
          </SubmitButtonContainer>
        </>
      )}
    </DashboardLayout>
  );
};

export default TeacherAttendance;
