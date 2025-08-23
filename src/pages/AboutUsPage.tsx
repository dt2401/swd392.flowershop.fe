import React from 'react';
import { motion } from 'framer-motion';
import './AboutUsPage.css';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export const AboutUsPage: React.FC = () => {
  const teamMembers: TeamMember[] = [
    {
      id: '1',
      name: 'Emily Johnson',
      role: 'Founder & Lead Florist',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80',
      bio: 'Emily founded ROSAA with a passion for bringing nature\'s beauty into people\'s homes and special moments. With over 15 years of floral design experience, she continues to lead our creative direction.'
    },
    {
      id: '2',
      name: 'Michael Chen',
      role: 'Creative Director',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80',
      bio: 'Michael brings his background in fine arts to create stunning floral arrangements that tell a story. His innovative designs have been featured in numerous publications and events.'
    },
    {
      id: '3',
      name: 'Sophia Rodriguez',
      role: 'Sustainability Manager',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=388&q=80',
      bio: 'Sophia ensures our business practices are environmentally responsible. She works with local growers to source sustainable flowers and implements eco-friendly practices throughout our operations.'
    },
    {
      id: '4',
      name: 'David Wilson',
      role: 'Head of Operations',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80',
      bio: 'David manages our daily operations and ensures timely delivery of every arrangement. His background in logistics keeps our business running smoothly even during peak seasons.'
    }
  ];

  return (
    <div className="about-us-page">
      <div className="about-us-page__hero">
        <div className="about-us-page__hero-content">
          <h1 className="about-us-page__hero-title">Our Story</h1>
          <p className="about-us-page__hero-subtitle">
            Bringing nature's beauty to your doorstep since 1969
          </p>
        </div>
      </div>
      
      <div className="about-us-page__content">
        {/* Our Story Section */}
        <section className="about-us-page__section">
          <div className="about-us-page__two-column">
            <div className="about-us-page__column">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="about-us-page__section-title">Blooming Since 1969</h2>
                <p className="about-us-page__text">
                  ROSAA began as a small flower stand in downtown New York, founded by Elizabeth Rose with a simple mission: to share the joy and beauty of flowers with the community.
                </p>
                <p className="about-us-page__text">
                  Over five decades later, we've grown into a beloved flower delivery service while staying true to our roots. Each bouquet we create is still handcrafted with the same care and attention to detail that Elizabeth brought to her first arrangements.
                </p>
                <p className="about-us-page__text">
                  Today, we combine traditional floristry techniques with modern sustainability practices to create beautiful, long-lasting arrangements that bring nature's splendor into your home.
                </p>
              </motion.div>
            </div>
            <div className="about-us-page__column">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="about-us-page__image-container"
              >
                <img 
                  src="https://images.unsplash.com/photo-1606800052052-a08af7148866?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80" 
                  alt="Our flower shop" 
                  className="about-us-page__image"
                />
              </motion.div>
            </div>
          </div>
        </section>
        
        {/* Our Values Section */}
        <section className="about-us-page__section about-us-page__values-section">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="about-us-page__section-title about-us-page__section-title--centered">Our Values</h2>
            
            <div className="about-us-page__values">
              <div className="about-us-page__value-card">
                <div className="about-us-page__value-icon">🌱</div>
                <h3 className="about-us-page__value-title">Sustainability</h3>
                <p className="about-us-page__value-text">
                  We partner with local, environmentally responsible growers and use eco-friendly practices in all aspects of our business.
                </p>
              </div>
              
              <div className="about-us-page__value-card">
                <div className="about-us-page__value-icon">🤝</div>
                <h3 className="about-us-page__value-title">Community</h3>
                <p className="about-us-page__value-text">
                  We believe in giving back to our community through floral education programs and donations to local causes.
                </p>
              </div>
              
              <div className="about-us-page__value-card">
                <div className="about-us-page__value-icon">✨</div>
                <h3 className="about-us-page__value-title">Creativity</h3>
                <p className="about-us-page__value-text">
                  We approach each arrangement as a unique piece of art, combining traditional techniques with innovative design.
                </p>
              </div>
              
              <div className="about-us-page__value-card">
                <div className="about-us-page__value-icon">❤️</div>
                <h3 className="about-us-page__value-title">Care</h3>
                <p className="about-us-page__value-text">
                  Every bouquet is created with attention to detail and delivered with care to ensure it brings joy to its recipient.
                </p>
              </div>
            </div>
          </motion.div>
        </section>
        
        {/* Our Team Section */}
        <section className="about-us-page__section">
          <h2 className="about-us-page__section-title about-us-page__section-title--centered">Meet Our Team</h2>
          
          <div className="about-us-page__team">
            {teamMembers.map((member, index) => (
              <motion.div 
                key={member.id}
                className="about-us-page__team-member"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="about-us-page__team-photo-container">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="about-us-page__team-photo" 
                  />
                </div>
                <h3 className="about-us-page__team-name">{member.name}</h3>
                <p className="about-us-page__team-role">{member.role}</p>
                <p className="about-us-page__team-bio">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};