import React, { useState, useEffect } from "react";
import styled from "styled-components";
import DashboardLayout from "../../components/common/DashboardLayout";
import { adminAPI } from "../../services/api";
import { FaTrash, FaBullhorn, FaPaperPlane } from "react-icons/fa";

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
    border-color: var(--admin-accent);
    background: white;
  }
`;

const TextArea = styled.textarea`
  padding: 10px 14px;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  min-height: 100px;
  resize: vertical;
  background: var(--background);
  color: var(--text-primary);
  font-family: inherit;

  &:focus {
    border-color: var(--admin-accent);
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

const AnnouncementList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const AnnouncementItem = styled.div`
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  border: 1px solid var(--border);
  transition: all 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-md);
  }
`;

const AnnouncementInfo = styled.div`
  flex: 1;
  h4 {
    margin: 0 0 8px 0;
    color: var(--text-primary);
    font-size: 16px;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  p {
    margin: 0;
    color: var(--text-primary);
    font-size: 14px;
    line-height: 1.5;
  }
  .meta {
    margin-top: 12px;
    display: flex;
    gap: 16px;
    font-size: 12px;
    color: var(--text-secondary);
  }
`;

const AudienceBadge = styled.span`
  background: var(--background);
  color: var(--text-secondary);
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  text-transform: uppercase;
  font-weight: 600;
  border: 1px solid var(--border);
`;

const DeleteButton = styled.button`
  background: #fee2e2;
  color: #ef4444;
  border: none;
  padding: 8px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  margin-left: 16px;

  &:hover {
    background: #fecaca;
  }
`;

const AdminAnnouncements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    audience: "all",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const response = await adminAPI.getAnnouncements();
      setAnnouncements(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching announcements:", error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await adminAPI.addAnnouncement(formData);
      setFormData({ title: "", content: "", audience: "all" });
      fetchAnnouncements();
    } catch (error) {
      console.error("Error posting announcement:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this announcement?")) {
      try {
        await adminAPI.deleteAnnouncement(id);
        fetchAnnouncements();
      } catch (error) {
        console.error("Error deleting announcement:", error);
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
                <FaBullhorn size={20} />
              </span>
              Announcements
            </Title>
            <Subtitle>Manage school-wide announcements and notices</Subtitle>
          </div>
        </Header>

        <FormCard onSubmit={handleSubmit}>
          <InputGroup>
            <Label>Title</Label>
            <Input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              required
              placeholder="e.g. School Holiday Notice"
            />
          </InputGroup>

          <InputGroup>
            <Label>Content</Label>
            <TextArea
              value={formData.content}
              onChange={(e) =>
                setFormData({ ...formData, content: e.target.value })
              }
              required
              placeholder="Details of the announcement..."
            />
          </InputGroup>

          <InputGroup>
            <Label>Audience</Label>
            <Select
              value={formData.audience}
              onChange={(e) =>
                setFormData({ ...formData, audience: e.target.value })
              }
            >
              <option value="all">Entire School</option>
              <option value="students">Students Only</option>
              <option value="teachers">Teachers Only</option>
              <option value="parents">Parents Only</option>
            </Select>
          </InputGroup>

          <Button type="submit">
            <FaPaperPlane /> Post Announcement
          </Button>
        </FormCard>

        <AnnouncementList>
          {loading ? (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center' }}>Loading announcements...</p>
          ) : (
            announcements.map((announcement) => (
              <AnnouncementItem key={announcement._id}>
                <AnnouncementInfo>
                  <h4>
                    {announcement.title}
                    <AudienceBadge>{announcement.audience}</AudienceBadge>
                  </h4>
                  <p>{announcement.content}</p>
                  <div className="meta">
                    <span>
                      Posted:{" "}
                      {new Date(announcement.date).toLocaleDateString()}
                    </span>
                  </div>
                </AnnouncementInfo>
                <DeleteButton onClick={() => handleDelete(announcement._id)} title="Delete Data">
                  <FaTrash />
                </DeleteButton>
              </AnnouncementItem>
            ))
          )}
          {!loading && announcements.length === 0 && (
            <p style={{ textAlign: "center", color: "var(--text-secondary)", marginTop: '20px' }}>
              No announcements found. Post one above.
            </p>
          )}
        </AnnouncementList>
      </Container>
    </DashboardLayout>
  );
};

export default AdminAnnouncements;
