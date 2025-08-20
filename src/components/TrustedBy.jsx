import React from 'react';

const locations = [
  { name: 'Uganda', code: 'ug' },
  { name: 'Tanzania', code: 'tz' },
  { name: 'Rwanda', code: 'rw' },
  { name: 'Kenya', code: 'ke' },
  { name: 'Burundi', code: 'bi' },
  { name: 'Nigeria', code: 'ng' },
  { name: 'Ivory Coast', code: 'ci' },
  { name: 'Gabon', code: 'ga' }
];

const focusAreas = [
  {
    title: 'Tech',
    skills: ['Software Development', 'IT Support', 'Data Analysis', 'Cybersecurity', 'Cloud Computing', 'Mobile App Development']
  },
  {
    title: 'Marketing/Online Marketing',
    skills: ['Digital Marketing', 'SEO', 'SEM', 'Content Strategy', 'Social Media Marketing', 'Affiliate Marketing']
  },
  {
    title: 'Web Communication',
    skills: ['Web Design', 'UX/UI Design', 'Content Creation', 'Web Development', 'Web Analytics']
  },
  {
    title: 'Community Management',
    skills: ['Social Media Management', 'Community Engagement', 'Content Curation']
  },
  {
    title: 'Sales',
    skills: ['Sales Strategy', 'CRM', 'Business Development', 'Lead Generation']
  },
  {
    title: 'Human Resources (HR)',
    skills: ['Recruitment', 'Employee Engagement', 'Training and Development', 'HR Operations']
  },
  {
    title: 'Photography & Video Production',
    skills: ['Photography', 'Video Production', 'Videography for Social Media', 'Content Editing']
  },
  {
    title: 'AI Optimization & Automation',
    skills: ['AI Chatbots and Virtual Assistants', 'AI-Based Marketing Tools', 'Data Analytics & AI', 'AI in Sales', 'Automation Tools']
  },
  {
    title: 'Entrepreneur Leadership',
    skills: ['Leadership Development', 'Entrepreneurship', 'Business Strategy', 'Innovation & Growth', 'Startup Mentoring & Coaching']
  },
  {
    title: 'Law',
    skills: ['Legal Support and Guidance']
  },
  {
    title: 'Design & Creative',
    skills: ['Graphic Design', 'Creative Direction']
  },
  {
    title: 'Business Administration/Operations',
    skills: ['Operations Management']
  },
  {
    title: 'Data Science & Machine Learning',
    skills: ['Data Science', 'Machine Learning']
  },
  {
    title: 'Sustainability & Environmental Studies',
    skills: ['Environmental Science', 'Sustainability Management']
  }
];

export default function TrustedBy() {
  return (
    <section className="trusted-by" id="trust">
      <div className="container">
        {/* Locations Section */}
        <div className="locations-section">
          <h2 className="section-title">Our Reach Across Africa</h2>
          <p className="section-subtitle">Connecting talent and opportunities across multiple countries</p>
          <div className="locations-grid">
            {locations.map((location, index) => (
              <div key={index} className="location-card">
                <img 
                  src={`https://flagcdn.com/w40/${location.code}.png`}
                  alt={`${location.name} flag`}
                  className="location-flag-img"
                />
                <span className="location-name">{location.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Focus Areas Section */}
        <div className="focus-areas-section">
          <h2 className="section-title">Focus Areas</h2>
          <p className="section-subtitle">Expertise across diverse industries and specializations</p>
          <div className="focus-areas-grid">
            {focusAreas.map((area, index) => (
              <div key={index} className="focus-area-card">
                <h3 className="focus-area-title">{area.title}</h3>
                <ul className="skills-list">
                  {area.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="skill-item">{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
