import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { FiSearch, FiPlus, FiUser, FiMail, FiLayers, FiHash, FiMoreVertical, FiEdit2, FiTrash2, FiUsers, FiUserPlus } from "react-icons/fi";
import DashboardLayout from "../../components/common/DashboardLayout";
import { adminAPI } from "../../services/api";

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
`;

const Title = styled.h1`
  font-size: 28px;
  color: var(--text-primary);
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Subtitle = styled.p`
  color: var(--text-secondary);
  font-size: 14px;
  margin-top: 5px;
`;

const TabsContainer = styled.div`
  display: flex;
  background: white;
  padding: 6px;
  border-radius: 16px;
  box-shadow: var(--shadow-sm);
  width: fit-content;
  margin-bottom: 30px;
`;

const Tab = styled.button`
  padding: 10px 24px;
  border-radius: 12px;
  border: none;
  background: ${props => props.$active ? 'var(--admin-accent)' : 'transparent'};
  color: ${props => props.$active ? 'white' : 'var(--text-secondary)'};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    color: ${props => props.$active ? 'white' : 'var(--text-primary)'};
    background: ${props => props.$active ? 'var(--admin-accent)' : 'var(--background)'};
  }
`;

const Card = styled.div`
  background: white;
  border-radius: 20px;
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  border: 1px solid var(--border);
`;

const SearchBar = styled.div`
  display: flex;
  align-items: center;
  background: var(--background);
  border-radius: 12px;
  padding: 12px 20px;
  margin: 24px;
  border: 1px solid var(--border);
  width: 300px;
  transition: all 0.2s;

  &:focus-within {
    border-color: var(--admin-accent);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }

  input {
    border: none;
    background: transparent;
    margin-left: 10px;
    outline: none;
    width: 100%;
    color: var(--text-primary);
    font-size: 14px;
    
    &::placeholder {
      color: var(--text-secondary);
    }
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const Th = styled.th`
  text-align: left;
  padding: 16px 24px;
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border-bottom: 1px solid var(--border);
`;

const Td = styled.td`
  padding: 20px 24px;
  color: #334155;
  font-size: 14px;
  border-bottom: 1px solid var(--background);

  &:first-child {
    font-weight: 500;
    color: var(--text-primary);
  }
`;

const Tr = styled.tr`
  transition: all 0.2s;
  
  &:hover {
    background-color: var(--background);
  }
  
  &:last-child ${Td} {
    border-bottom: none;
  }
`;

const AvatarCircle = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #fca5a5 0%, #ef4444 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 14px;
  margin-right: 12px;
  box-shadow: 0 4px 6px -1px rgba(37, 99, 235, 0.2);
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  padding: 30px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
`;

const StyledInput = styled.input`
  padding: 12px 16px;
  border: 1px solid var(--border);
  border-radius: 10px;
  font-size: 14px;
  transition: all 0.2s;
  outline: none;
  background: var(--background);
  color: var(--text-primary);

  &:focus {
    background: white;
    border-color: var(--admin-accent);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
`;

const StyledSelect = styled.select`
  padding: 12px 16px;
  border: 1px solid var(--border);
  border-radius: 10px;
  font-size: 14px;
  transition: all 0.2s;
  outline: none;
  background: var(--background);
  appearance: none;
  color: var(--text-primary);
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
  background-position: right 0.5rem center;
  background-repeat: no-repeat;
  background-size: 1.5em 1.5em;

  &:focus {
    background-color: white;
    border-color: var(--admin-accent);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
`;

const SubmitButton = styled.button`
  background: linear-gradient(135deg, var(--admin-accent) 0%, #dc2626 100%);
  color: white;
  padding: 14px 28px;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 6px -1px rgba(37, 99, 235, 0.2);
  transition: all 0.2s;
  width: fit-content;
  margin: 0 30px 30px;
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 15px -3px rgba(37, 99, 235, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px;
  color: var(--text-secondary);

  svg {
    width: 48px;
    height: 48px;
    margin-bottom: 16px;
    opacity: 0.5;
  }
`;

const ActionButton = styled.button`
  background: none;
  border: none;
  color: #ef4444;
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  transition: all 0.2s;

  &:hover {
    background: #fef2f2;
    transform: scale(1.1);
  }
`;



const AdminStudents = () => {
  const [activeTab, setActiveTab] = useState('list');
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    rollNumber: "",
    className: "",
  });
  const [classes, setClasses] = useState([]);
  const [message, setMessage] = useState("");
  const [students, setStudents] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  useEffect(() => {
    fetchStudents();
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const response = await adminAPI.getClasses();
      setClasses(response.data || []);
    } catch (error) {
      console.error("Error fetching classes:", error);
      setClasses([]);
    }
  };

  const fetchStudents = async () => {
    try {
      const response = await adminAPI.getStudents();
      setStudents(response.data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  // Create or Update Student
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        additionalData: {
          rollNumber: formData.rollNumber,
          class: formData.className,
        },
      };

      if (editingId) {
        await adminAPI.updateStudent(editingId, payload);
        setMessage("Student updated successfully!");
      } else {
        await adminAPI.registerStudent(payload);
        setMessage("Student created successfully!");
      }

      setFormData({
        name: "",
        email: "",
        password: "",
        rollNumber: "",
        className: "",
      });
      setEditingId(null);
      fetchStudents();
      setTimeout(() => {
        setMessage("");
        setActiveTab('list');
      }, 1500);

    } catch (error) {
      setMessage(error.response?.data?.message || "Error saving student");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student? This action cannot be undone.")) {
      try {
        await adminAPI.deleteStudent(id);
        fetchStudents();
      } catch (error) {
        console.error("Error deleting student:", error);
        alert("Failed to delete student");
      }
    }
  };



  const handleEdit = (student) => {
    setEditingId(student._id);
    setFormData({
      name: student.userId?.name || "",
      email: student.userId?.email || "",
      password: "", // Leave empty to keep unchanged
      rollNumber: student.rollNumber || "",
      className: student.class?._id || "",
    });
    setActiveTab('form');
  };

  // Filter students based on search query
  const filteredStudents = students.filter((student) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      student.userId?.name?.toLowerCase().includes(query) ||
      student.userId?.email?.toLowerCase().includes(query) ||
      student.rollNumber?.toLowerCase().includes(query) ||
      student.class?.name?.toLowerCase().includes(query) ||
      student.class?.section?.toLowerCase().includes(query)
    );
  });

  return (
    <DashboardLayout role="admin">
      <Container>
        <Header>
          <div>
            <Title>
              <span style={{ 
                background: 'linear-gradient(135deg, #fca5a5 0%, #ef4444 100%)',  
                color: 'white', 
                padding: '8px', 
                borderRadius: '10px',
                display: 'flex'
              }}>
                <FiUsers size={24} />
              </span>
              Student Management
            </Title>
            <Subtitle>Manage student enrollments and records</Subtitle>
          </div>
        </Header>

        <TabsContainer>
          <Tab $active={activeTab === 'list'} onClick={() => setActiveTab('list')}>
            <FiLayers /> Directory
          </Tab>
          <Tab 
            $active={activeTab === 'form'} 
            onClick={() => {
              setActiveTab('form');
              setEditingId(null);
              setFormData({
                name: "",
                email: "",
                password: "",
                rollNumber: "",
                className: "",
              });
            }}
          >
            <FiUserPlus /> Enroll Student
          </Tab>
        </TabsContainer>

        {activeTab === 'list' ? (
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <SearchBar>
                <FiSearch color="var(--text-secondary)" size={18} />
                <input 
                  type="text" 
                  placeholder="Search by name, roll no..." 
                  onChange={(e) => handleSearch(e.target.value)}
                />
              </SearchBar>
            </div>

            {filteredStudents.length === 0 ? (
              <EmptyState>
                <FiUsers />
                <h3>No students found</h3>
                <p>Try adjusting your search or add a new student.</p>
              </EmptyState>
            ) : (
              <Table>
                <thead>
                  <tr>
                    <Th>Student Name</Th>
                    <Th>Roll Number</Th>
                    <Th>Class</Th>
                    <Th>Email</Th>
                    <Th>Enrollment Date</Th>
                    <Th>Actions</Th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student) => (
                    <Tr key={student._id}>
                      <Td>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                          <AvatarCircle>
                            {(student.userId?.name || '?').charAt(0).toUpperCase()}
                          </AvatarCircle>
                          {student.userId?.name}
                        </div>
                      </Td>
                      <Td>
                        <span style={{ 
                          background: '#fef2f2', 
                          color: '#ef4444', 
                          padding: '4px 10px', 
                          borderRadius: '6px', 
                          fontSize: '12px', 
                          fontWeight: '600' 
                        }}>
                          #{student.rollNumber}
                        </span>
                      </Td>
                      <Td>{student.class?.name} - {student.class?.section}</Td>
                      <Td>{student.userId?.email}</Td>
                      <Td style={{ color: 'var(--text-secondary)' }}>
                        {new Date().toLocaleDateString()}
                      </Td>

                      <Td>
                        <ActionButton onClick={() => handleEdit(student)}>
                          <FiEdit2 />
                        </ActionButton>
                        <ActionButton onClick={() => handleDelete(student._id)}>
                          <FiTrash2 />
                        </ActionButton>
                      </Td>
                    </Tr>
                  ))}
                </tbody>
              </Table>
            )}
          </Card>
        ) : (
          <Card>
            <div style={{ padding: '30px', borderBottom: '1px solid var(--border)' }}>
              <h3 style={{ margin: 0, color: 'var(--text-primary)' }}>{editingId ? "Edit Student" : "New Student Registration"}</h3>
              <p style={{ margin: '5px 0 0', color: 'var(--text-secondary)', fontSize: '14px' }}>Fill in the details to register a new student.</p>
            </div>
            
            <form onSubmit={handleSubmit}>
              <FormGrid>
                <FormGroup>
                  <Label>Full Name</Label>
                  <div style={{ position: 'relative' }}>
                    <StyledInput
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="e.g. John Doe"
                      style={{ width: '100%', paddingLeft: '40px' }}
                    />
                    <FiUser style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-secondary)' }} />
                  </div>
                </FormGroup>

                <FormGroup>
                  <Label>Email Address</Label>
                  <div style={{ position: 'relative' }}>
                    <StyledInput
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="student@school.com"
                      style={{ width: '100%', paddingLeft: '40px' }}
                    />
                    <FiMail style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-secondary)' }} />
                  </div>
                </FormGroup>

                <FormGroup>
                  <Label>Password</Label>
                  <StyledInput
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required={!editingId} // Password is only required for new students
                    placeholder="••••••••"
                    style={{ width: '100%' }}
                  />
                </FormGroup>

                <FormGroup>
                  <Label>Roll Number</Label>
                  <div style={{ position: 'relative' }}>
                    <StyledInput
                      type="text"
                      name="rollNumber"
                      value={formData.rollNumber}
                      onChange={handleChange}
                      required
                      placeholder="e.g. 10A001"
                      style={{ width: '100%', paddingLeft: '40px' }}
                    />
                    <FiHash style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-secondary)' }} />
                  </div>
                </FormGroup>

                <FormGroup>
                  <Label>Class & Section</Label>
                  <StyledSelect
                    name="className"
                    value={formData.className}
                    onChange={handleChange}
                    required
                    style={{ width: '100%' }}
                  >
                    <option value="">Select a class</option>
                    {classes.map((cls) => (
                      <option key={cls._id} value={cls._id}>
                        {cls.name} - {cls.section}
                      </option>
                    ))}
                  </StyledSelect>
                </FormGroup>
              </FormGrid>

              {message && (
                <div style={{ 
                  margin: '0 30px 20px', 
                  padding: '12px', 
                  borderRadius: '8px', 
                  background: message.includes('success') ? '#dcfce7' : '#fee2e2',
                  color: message.includes('success') ? '#166534' : '#991b1b',
                  fontSize: '14px'
                }}>
                  {message}
                </div>
              )}

              <SubmitButton type="submit">
                {editingId ? <FiEdit2 size={18} /> : <FiPlus size={18} />}
                {editingId ? "Update Student" : "Register Student"}
              </SubmitButton>
            </form>
          </Card>
        )}
      </Container>
    </DashboardLayout>
  );
};

export default AdminStudents;
