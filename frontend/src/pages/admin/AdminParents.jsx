import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { FiSearch, FiPlus, FiUser, FiMail, FiPhone, FiLayers, FiUsers, FiTrash2, FiEdit2 } from "react-icons/fi";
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
  vertical-align: middle;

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
  box-shadow: 0 4px 6px -1px rgba(219, 39, 119, 0.2);
`;

const ChildBadge = styled.span`
  background: #fef2f2;
  color: #ef4444;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  display: inline-block;
  margin-right: 6px;
  border: 1px solid #fee2e2;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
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
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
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
  color: var(--text-primary);

  &:focus {
    background-color: white;
    border-color: var(--admin-accent);
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
  }
  
  &[multiple] {
    min-height: 120px;
    padding: 8px;
    option {
      padding: 8px;
      margin-bottom: 2px;
      border-radius: 6px;
      &:checked { background: #fef2f2; color: var(--admin-accent); }
    }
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



const AdminParents = () => {
  const [activeTab, setActiveTab] = useState('list');
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });
  const [parents, setParents] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [message, setMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  useEffect(() => {
    fetchParents();
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await adminAPI.getStudents();
      setStudents(response.data || []);
    } catch (error) {
      console.error("Error fetching students:", error);
      setStudents([]);
    }
  };

  const fetchParents = async () => {
    try {
      const response = await adminAPI.getParents();
      setParents(response.data);
    } catch (error) {
      console.error("Error fetching parents:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        additionalData: {
          phone: formData.phone,
          children: selectedStudents,
        },
      };

      if (editingId) {
        await adminAPI.updateParent(editingId, payload);
        setMessage("Parent updated successfully!");
      } else {
        await adminAPI.registerParent(payload);
        setMessage("Parent created successfully!");
      }

      setFormData({ name: "", email: "", password: "", phone: "" });
      setSelectedStudents([]);
      setEditingId(null);
      fetchParents();
      setTimeout(() => {
        setMessage("");
        setActiveTab('list');
      }, 1500);
    } catch (error) {
      setMessage(error.response?.data?.message || "Error saving parent");
    }

  };

  const handleEdit = (parent) => {
    setEditingId(parent._id);
    setFormData({
      name: parent.userId?.name || "",
      email: parent.userId?.email || "",
      password: "",
      phone: parent.phone || "",
    });
    setSelectedStudents(parent.children?.map(c => c._id) || []);
    setActiveTab('form');
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this parent? This action cannot be undone.")) {
      try {
        await adminAPI.deleteParent(id);
        fetchParents();
      } catch (error) {
        console.error("Error deleting parent:", error);
        alert("Failed to delete parent");
      }
    }
  };

  const filteredParents = parents.filter(parent => 
    parent.userId?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    parent.userId?.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    parent.phone?.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
              Parent Management
            </Title>
            <Subtitle>Manage parent records and student associations</Subtitle>
          </div>
        </Header>

        <TabsContainer>
          <Tab $active={activeTab === 'list'} onClick={() => setActiveTab('list')}>
            <FiLayers /> All Parents
          </Tab>
          <Tab 
            $active={activeTab === 'form'} 
            onClick={() => {
              setActiveTab('form');
              setEditingId(null);
              setFormData({ name: "", email: "", password: "", phone: "" });
              setSelectedStudents([]);
            }}
          >
            <FiPlus /> Add Parent
          </Tab>
        </TabsContainer>

        {activeTab === 'list' ? (
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <SearchBar>
                <FiSearch color="var(--text-secondary)" size={18} />
                <input 
                  type="text" 
                  placeholder="Search name, email or phone..." 
                  onChange={(e) => handleSearch(e.target.value)}
                />
              </SearchBar>
            </div>

            {filteredParents.length === 0 ? (
              <EmptyState>
                <FiUsers />
                <h3>No parents found</h3>
                <p>Try adjusting your search or add a new parent.</p>
              </EmptyState>
            ) : (
              <Table>
                <thead>
                  <tr>
                    <Th>Parent Name</Th>
                    <Th>Phone</Th>

                    <Th>Children</Th>
                    <Th>Actions</Th>
                  </tr>
                </thead>
                <tbody>
                  {filteredParents.map((parent) => (
                    <Tr key={parent._id}>
                      <Td>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                          <AvatarCircle>
                            {(parent.userId?.name || '?').charAt(0).toUpperCase()}
                          </AvatarCircle>
                          <div>
                            <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{parent.userId?.name}</div>
                            <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{parent.userId?.email}</div>
                          </div>
                        </div>
                      </Td>
                      <Td>{parent.phone}</Td>
                      <Td>
                        {parent.children && parent.children.length > 0 ? (
                          parent.children.map((child) => (
                            <ChildBadge key={child._id}>
                              {child.userId?.name || "Unknown"}
                            </ChildBadge>
                          ))
                        ) : (
                          <span style={{ color: '#cbd5e1', fontSize: '13px' }}>No children linked</span>
                        )}
                      </Td>


                      <Td>
                        <ActionButton onClick={() => handleEdit(parent)}>
                          <FiEdit2 />
                        </ActionButton>
                        <ActionButton onClick={() => handleDelete(parent._id)}>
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
              <h3 style={{ margin: 0, color: 'var(--text-primary)' }}>{editingId ? "Edit Parent" : "Register Parent"}</h3>
              <p style={{ margin: '5px 0 0', color: 'var(--text-secondary)', fontSize: '14px' }}>Create or update parent account.</p>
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
                      placeholder="e.g. Martha Kent"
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
                      placeholder="parent@example.com"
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
                    required
                    placeholder="••••••••"
                    style={{ width: '100%' }}
                  />
                </FormGroup>

                <FormGroup>
                  <Label>Phone Number</Label>
                  <div style={{ position: 'relative' }}>
                    <StyledInput
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="+1 234 567 890"
                      style={{ width: '100%', paddingLeft: '40px' }}
                    />
                    <FiPhone style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-secondary)' }} />
                  </div>
                </FormGroup>

                <FormGroup>
                  <Label>Link Students (Multiple)</Label>
                  <StyledSelect
                    multiple
                    value={selectedStudents}
                    onChange={(e) => {
                      const options = Array.from(
                        e.target.selectedOptions,
                        (option) => option.value
                      );
                      setSelectedStudents(options);
                    }}
                  >
                    {students.map((student) => (
                      <option key={student._id} value={student._id}>
                        {student.userId?.name} - {student.class?.name || "No Class"}
                      </option>
                    ))}
                  </StyledSelect>
                  <small style={{ color: 'var(--text-secondary)', fontSize: '12px', marginTop: '4px' }}>
                    Hold Ctrl/Cmd to select multiple students.
                  </small>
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
                <FiPlus size={18} />
                {editingId ? "Update Parent" : "Create Parent Account"}
              </SubmitButton>
            </form>
          </Card>
        )}
      </Container>
    </DashboardLayout>
  );
};

export default AdminParents;
