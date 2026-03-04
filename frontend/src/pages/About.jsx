import React from "react";
import styled from "styled-components";
import {
  FaBook,
  FaTrophy,
  FaGlobe,
  FaLightbulb,
  FaHistory,
  FaUserTie,
  FaChalkboardTeacher,
  FaBullseye,
  FaUniversity,
} from "react-icons/fa";
import Navbar from "../components/common/Navbar";

const Container = styled.div`
  min-height: 100vh;
  background: #F8FAFC; /* Slate 50 */
`;

const Content = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 6rem 2rem;

  @media (max-width: 768px) {
    padding: 3rem 1rem;
  }
`;

const HeaderSection = styled.div`
  text-align: center;
  margin-bottom: 5rem;
`;

const Title = styled.h1`
  font-size: 3rem;
  color: #0F172A; /* Slate 900 */
  font-weight: 800;
  margin-bottom: 1.5rem;
  letter-spacing: -0.025em;

  @media (max-width: 768px) {
    font-size: 2.25rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.25rem;
  color: #64748b; /* Slate 500 */
  max-width: 750px;
  margin: 0 auto;
  line-height: 1.7;
`;

const GridSection = styled.section`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5rem;
  margin-bottom: 8rem;
  align-items: center;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const TextBlock = styled.div`
  h2 {
    font-size: 2.25rem;
    color: #0F172A;
    margin-bottom: 1.5rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 1rem;
    letter-spacing: -0.025em;
  }

  p {
    font-size: 1.1rem;
    line-height: 1.8;
    color: #475569; /* Slate 600 */
  }
`;

const IconCircle = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 12px;
  background: #EFF6FF; /* Blue 50 */
  color: var(--primary); /* Blue 600 */
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
`;

const ImagePlaceholder = styled.div`
  width: 100%;
  height: 350px;
  background: #E2E8F0; /* Slate 200 */
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  align-items: center;
  justify-content: center;
  color: #64748b;
  font-size: 1.25rem;
  font-weight: 600;
  box-shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.06);
`;

const FeaturesSection = styled.div`
  margin-bottom: 8rem;
  text-align: center;
`;

const SectionTitle = styled.h2`
  font-size: 2.25rem;
  color: #0F172A;
  margin-bottom: 3rem;
  font-weight: 800;
  letter-spacing: -0.025em;
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const FeatureCard = styled.div`
  background: white;
  padding: 3rem 2rem;
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
  transition: all 0.3s ease;
  border: 1px solid #E2E8F0;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
    border-color: #CBD5E1;
  }

  h3 {
    font-size: 1.25rem;
    color: #0F172A;
    margin: 1.5rem 0 1rem;
    font-weight: 600;
  }

  p {
    color: #64748b;
    line-height: 1.6;
  }
`;

const MainIcon = styled.div`
  width: 72px;
  height: 72px;
  border-radius: 16px;
  background: #F1F5F9; /* Slate 100 */
  color: #334155; /* Slate 700 */
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  margin: 0 auto;
  transition: all 0.3s ease;
  
  ${FeatureCard}:hover & {
    background: var(--primary);
    color: white;
  }
`;

const LeadershipSection = styled.section`
  text-align: center;
`;

const LeadershipGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 3rem;
  max-width: 1000px;
  margin: 0 auto;
`;

const LeaderCard = styled.div`
  background: white;
  padding: 3rem;
  border-radius: 16px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  border: 1px solid #E2E8F0;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  /* Professional Color accent bar at top */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: var(--primary);
  }

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  }
`;

const Avatar = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: #F1F5F9;
  margin: 0 auto 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: #64748b;
  border: 4px solid white;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
`;

const LeaderName = styled.h3`
  font-size: 1.5rem;
  color: #0F172A;
  margin-bottom: 0.5rem;
  font-weight: 700;
`;

const LeaderRole = styled.p`
  color: var(--primary); /* Professional Blue */
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-size: 0.875rem;
  margin-bottom: 1.5rem;
`;

const LeaderQuote = styled.p`
  color: #475569;
  font-style: italic;
  line-height: 1.8;
  font-size: 1rem;
`;

const About = () => {
  return (
    <Container>
      <Navbar />

      <Content>
        <HeaderSection>
          <Title>About Horizon Public School</Title>
          <Subtitle>
            A legacy of excellence, a future of innovation. Dedicated to shaping 
            the leaders of tomorrow through holistic education and professional development.
          </Subtitle>
        </HeaderSection>
        
        <GridSection>
          <TextBlock>
            <h2>
              <IconCircle>
                <FaLightbulb />
              </IconCircle>
              Our Mission
            </h2>
            <p>
              Horizon Public School is dedicated to providing exceptional education that 
              prepares students for success in an ever-changing world. We combine 
              traditional academic excellence with innovative teaching methods and 
              cutting-edge technology to foster critical thinking, creativity, and character.
            </p>
          </TextBlock>
          <ImagePlaceholder>
            <FaBullseye size={64} style={{ opacity: 0.5 }} />
            <span>Mission & Vision</span>
          </ImagePlaceholder>
        </GridSection>

        <GridSection>
          <ImagePlaceholder>
            <FaUniversity size={64} style={{ opacity: 0.5 }} />
            <span>Established 1998</span>
          </ImagePlaceholder>
          <TextBlock>
            <h2>
              <IconCircle>
                <FaHistory />
              </IconCircle>
              Our History
            </h2>
            <p>
              Founded in 1998, Horizon Public School has been serving the community for over 
              25 years. What started as a small institution with 50 students has grown into 
              a premier educational center with over 2,000 students and 150 dedicated faculty 
              members, consistently ranked among the top schools in the region.
            </p>
          </TextBlock>
        </GridSection>

        <FeaturesSection>
          <SectionTitle>Why Choose Us?</SectionTitle>
          <FeatureGrid>
            <FeatureCard>
              <MainIcon>
                <FaBook />
              </MainIcon>
              <h3>Academic Excellence</h3>
              <p>
                Comprehensive curriculum designed to foster critical thinking 
                and creativity through inquiry-based learning.
              </p>
            </FeatureCard>

            <FeatureCard>
              <MainIcon>
                <FaTrophy />
              </MainIcon>
              <h3>Achievement Focus</h3>
              <p>
                Recognized programs and competitive opportunities for student 
                success in academics, sports, and arts.
              </p>
            </FeatureCard>

            <FeatureCard>
              <MainIcon>
                <FaGlobe />
              </MainIcon>
              <h3>Global Perspective</h3>
              <p>
                International partnerships and cultural exchange programs to 
                prepare students for a globalized world.
              </p>
            </FeatureCard>
          </FeatureGrid>
        </FeaturesSection>

        <LeadershipSection>
          <SectionTitle>Our Leadership</SectionTitle>
          <LeadershipGrid>
            <LeaderCard>
              <Avatar><FaUserTie size={48} /></Avatar>
              <LeaderName>Dr. Vadivel</LeaderName>
              <LeaderRole>Chairman</LeaderRole>
              <LeaderQuote>
                "Education is not just about filling a bucket, but lighting a fire. 
                My vision is to create an institution where every child discovers 
                their unique spark and potential."
              </LeaderQuote>
            </LeaderCard>

            <LeaderCard>
              <Avatar><FaChalkboardTeacher size={48} /></Avatar>
              <LeaderName>Dr. Ram Raj</LeaderName>
              <LeaderRole>Principal</LeaderRole>
              <LeaderQuote>
                "At Horizon Public School, we believe in nurturing the whole child. 
                Our goal is to create safe, inclusive, and inspiring learning 
                environments where future leaders are born."
              </LeaderQuote>
            </LeaderCard>
          </LeadershipGrid>
        </LeadershipSection>

      </Content>
    </Container>
  );
};

export default About;
