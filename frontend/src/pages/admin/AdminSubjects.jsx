import React, { useState, useEffect } from "react";
import styled from "styled-components";
import DashboardLayout from "../../components/common/DashboardLayout";
import { adminAPI } from "../../services/api";
import { FaTrash, FaBook, FaPlus } from "react-icons/fa";

const Container = styled.div`
  max-width: 800px;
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

const FormCard = styled.form`
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  margin-bottom: 30px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  border: 1px solid var(--border);
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
`;

const Input = styled.input`
  padding: 10px 14px;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  background: var(--background);
  color: var(--text-primary);

  &:focus {
  &:focus {
    border-color: var(--admin-accent);
    background: white;
  }
    background: white;
  }
`;

const Select = styled.select`
  padding: 10px 14px;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  background: var(--background);
  color: var(--text-primary);

  &:focus {
    border-color: var(--admin-accent);
    background: white;
  }
`;

const Button = styled.button`
  background: linear-gradient(135deg, var(--admin-accent) 0%, #dc2626 100%);
  color: white;
  padding: 12px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  align-self: flex-start;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s;

  &:hover {
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
  }
`;

const SubjectList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const SubjectItem = styled.div`
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid var(--border);
  transition: all 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-md);
  }
`;

const SubjectInfo = styled.div`
  h4 {
    margin: 0 0 4px 0;
    color: var(--text-primary);
    font-size: 16px;
  }
  p {
    margin: 0;
    color: var(--text-secondary);
    font-size: 13px;
  }
  span {
    color: var(--admin-accent);
    font-size: 12px;
    background: #fef2f2;
    padding: 2px 8px;
    border-radius: 4px;
    margin-right: 8px;
  }
`;

const DeleteButton = styled.button`
  background: #fee2e2;
  color: #ef4444;
  border: none;
  padding: 8px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #fecaca;
  }
`;

const AdminSubjects = () => {
  const [subjects, setSubjects] = useState([]);

  const [classes, setClasses] = useState([]);
  const [uniqueClasses, setUniqueClasses] = useState([]);
  const [formData, setFormData] = useState({ name: "", code: "", className: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [subjectsRes, classesRes] = await Promise.all([
        adminAPI.getSubjects(),
        adminAPI.getClasses(),
      ]);
      setSubjects(subjectsRes.data);
      setClasses(classesRes.data);
      
      // Extract unique class names
      const uniqueNames = [...new Set(classesRes.data.map(c => c.name))];
      setUniqueClasses(uniqueNames);
      
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await adminAPI.addSubject(formData);
      setFormData({ name: "", code: "", className: "" });
      fetchData();
    } catch (error) {
      console.error("Error adding subject:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this subject?")) {
      try {
        await adminAPI.deleteSubject(id);
        fetchData();
      } catch (error) {
        console.error("Error deleting subject:", error);
      }
    }
  };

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
                <FaBook size={20} />
              </span>
              Manage Subjects
            </Title>
            <Subtitle>Add or remove subjects for classes</Subtitle>
          </div>
        </Header>

        <FormCard onSubmit={handleSubmit}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            <InputGroup>
              <Label>Subject Name</Label>
              <Input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
                placeholder="e.g. Mathematics"
              />
            </InputGroup>
            <InputGroup>
              <Label>Subject Code</Label>
              <Input
                type="text"
                value={formData.code}
                onChange={(e) =>
                  setFormData({ ...formData, code: e.target.value })
                }
                required
                placeholder="e.g. MAT101"
              />
            </InputGroup>
          </div>

          <InputGroup>
            <Label>Class</Label>
            <Select
              value={formData.className}
              onChange={(e) =>
                setFormData({ ...formData, className: e.target.value })
              }
              required
            >
              <option value="">Select Class</option>
              {uniqueClasses.map((className, index) => (
                <option key={index} value={className}>
                  Class {className}
                </option>
              ))}
            </Select>
          </InputGroup>

          <Button type="submit">
            <FaPlus /> Add Subject
          </Button>
        </FormCard>

        <SubjectList>
          {loading ? (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center' }}>Loading subjects...</p>
          ) : (
            subjects.map((subject) => (
              <SubjectItem key={subject._id}>
                <SubjectInfo>
                  <h4>{subject.name}</h4>
                  <p>Code: {subject.code}</p>
                  {subject.classes && subject.classes.length > 0 && (
                    <div style={{ marginTop: "8px" }}>
                      <span>
                        Class: {subject.classes[0].name} (All Sections)
                      </span>
                    </div>
                  )}
                </SubjectInfo>
                <DeleteButton onClick={() => handleDelete(subject._id)} title="Delete Subject">
                  <FaTrash />
                </DeleteButton>
              </SubjectItem>
            ))
          )}
          {!loading && subjects.length === 0 && (
            <p style={{ textAlign: "center", color: "var(--text-secondary)", marginTop: '20px' }}>
              No subjects found. Add one above.
            </p>
          )}
        </SubjectList>
      </Container>
    </DashboardLayout>
  );
};

export default AdminSubjects;
