import React, { useState, useEffect } from "react";
import styled from "styled-components";
import DashboardLayout from "../../components/common/DashboardLayout";
import { adminAPI } from "../../services/api";
import { FaTrash, FaPlus, FaLayerGroup } from "react-icons/fa";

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
  gap: 16px;
  align-items: flex-end;
  border: 1px solid var(--border);
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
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
  width: 100%;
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
  padding: 11px 20px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s;

  &:hover {
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
  }
`;

const ClassList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ClassItem = styled.div`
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

const ClassInfo = styled.div`
  h4 {
    margin: 0 0 4px 0;
    color: var(--text-primary);
    font-size: 16px;
  }
  span {
    color: var(--text-secondary);
    font-size: 14px;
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

const AdminClasses = () => {
  const [classes, setClasses] = useState([]);
  const [formData, setFormData] = useState({ name: "", section: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const response = await adminAPI.getClasses();
      setClasses(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching classes:", error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await adminAPI.addClass(formData);
      setFormData({ name: "", section: "" });
      fetchClasses();
    } catch (error) {
      console.error("Error adding class:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this class?")) {
      try {
        await adminAPI.deleteClass(id);
        fetchClasses();
      } catch (error) {
        console.error("Error deleting class:", error);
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
                <FaLayerGroup size={20} />
              </span>
              Manage Classes
            </Title>
            <Subtitle>Add or remove classes and sections</Subtitle>
          </div>
        </Header>

        <FormCard onSubmit={handleSubmit}>
          <InputGroup>
            <Label>Class Name (e.g. Grade 10)</Label>
            <Input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
              placeholder="Enter class name"
            />
          </InputGroup>
          <InputGroup>
            <Label>Section (e.g. A)</Label>
            <Input
              type="text"
              value={formData.section}
              onChange={(e) =>
                setFormData({ ...formData, section: e.target.value })
              }
              required
              placeholder="Enter section"
            />
          </InputGroup>
          <Button type="submit">
            <FaPlus /> Add Class
          </Button>
        </FormCard>

        <ClassList>
          {loading ? (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center' }}>Loading classes...</p>
          ) : (
            classes.map((cls) => (
              <ClassItem key={cls._id}>
                <ClassInfo>
                  <h4>{cls.name}</h4>
                  <span>Section: {cls.section}</span>
                </ClassInfo>
                <DeleteButton onClick={() => handleDelete(cls._id)} title="Delete Class">
                  <FaTrash />
                </DeleteButton>
              </ClassItem>
            ))
          )}
          {!loading && classes.length === 0 && (
            <p style={{ textAlign: "center", color: "var(--text-secondary)", marginTop: '20px' }}>
              No classes found. Add one above.
            </p>
          )}
        </ClassList>
      </Container>
    </DashboardLayout>
  );
};

export default AdminClasses;
