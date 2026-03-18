import React from 'react';
import './Certificates.css';
import { themeContext } from '../../Context';
import { useContext } from 'react';
import CertificateCard from '../CertificateCard/CertificateCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';

const Certificates = () => {
  const theme = useContext(themeContext);
  const darkMode = theme.state.darkMode;

  // Sample certificate data - can be extended with more certificates
  const certificates = [
    {
      id: 1,
      title: 'AWS Genrative AI',
      issuer: 'AWS',
      date: '2026',
      link: 'https://drive.google.com/file/d/10Gn1o0ZSUXPdg5Szsyy5_6vP74LqEesb/view?usp=drive_link',
      about: 'Earned AWS Certified AI Practitioner certification, validating foundational knowledge of AI, Machine Learning, and Generative AI on AWS.'
    },
    {
      id: 2,
      title: 'AWS Cloud Practitioner',
      issuer: 'AWS',
      date: '2026',
      link: 'https://drive.google.com/file/d/1Q_jjPIvphKT48h_yK_lxg0mEeaIaSvaq/view?usp=drive_link',
      about: 'Achieved AWS Certified Cloud Practitioner certification, demonstrating foundational knowledge of AWS cloud concepts, core services, security, and pricing models.'
    },
    {
      id: 3,
      title: 'Microsoft Power BI',
      issuer: 'Udemy',
      date: '2026',
      link: 'https://drive.google.com/file/d/1hFwpzXTERx60b3ASW2rc0O8LK3te4vFP/view?usp=drive_link',
      about: 'Completed Microsoft Power BI (Self Learning) certification, gaining hands-on experience in data visualization, dashboard creation, and business intelligence concepts.'
    },
    {
      id: 4,
      title: 'Data Analyitcs',
      issuer: 'Tata',
      date: '2025',
      link: 'https://drive.google.com/file/d/1QMewhhkug3s3fsqY2iEdb1-oTkj_Cw3f/view?usp=drive_link',
      about: 'Completed the GenAI Powered Data Analytics Job Simulation, gaining practical experience in exploratory data analysis, risk profiling, and AI-based delinquency prediction.'
    },
    {
      id: 5,
      title: 'GFG 160',
      issuer: 'GFG',
      date: '2025',
      link: 'https://drive.google.com/file/d/1Xb1KK7QBSQKAgCTFmz4csZ0YwfH4a83F/view?usp=drive_link',
      about: 'Completed the GfG 160 – 160 Days of Problem Solving 22-week course, strengthening Data Structures and Algorithms fundamentals through consistent practice'
    },
    {
      id: 6 ,
      title: 'GoogleAmbassdor',
      issuer: 'Google',
      date: '2025',
      link: 'https://drive.google.com/file/d/1Veor8Iq82zApMl1YasMZsHEv0dbdekKM/view?usp=drive_link',
      about: 'Participated in the Google Student Ambassador Program, actively contributing to events, collaboration initiatives, and community engagement activities.'
    },
    {
      id: 7,
      title: 'MongoBD',
      issuer: 'MongoDB, Inc.',
      date: '2025',
      link: 'https://drive.google.com/file/d/1r49gZIX06_RF-i8HnbKrc4DxO_9Qm97E/view?usp=drive_link',
      about: 'Developed practical understanding of MongoDB concepts, data modeling, and database management for building scalable applications.'
    },
    {
      id: 8,
      title: 'C++',
      issuer: 'Udemy',
      date: '2024',
      link: 'https://drive.google.com/file/d/1senehyeWQvQKcNb86Lb3aYbYpUfkydAF/view?usp=drive_link',
      about: 'Completed Master of Essential C++ Programming – Beginner to Advanced, building a strong foundation in C++ concepts including OOP, STL, functions, and memory managemen.'
    },
    {
      id: 9 ,
      title: 'Innotech',
      issuer: 'KIET',
      date: '2024',
      link: 'https://drive.google.com/file/d/1WWiIgY8Asol4CQDaksjG_z23uzoR6MP4/view?usp=drive_link',
      about: 'Demonstrated innovation, technical skills, and effective presentation abilities while contributing to sustainable solution initiatives.'
    },
  ];

  return (
    <div className="certificates" id="Certificates">
      <div className="certificates-header">
        <span style={{ color: darkMode ? 'white' : '' }}>My</span>
        <span className="highlight">Certificates</span>
        <p className="certificates-subtitle" style={{ color: darkMode ? '#a0a0a0' : '' }}>
          My certifications and achievements
        </p>
      </div>
      
      {/* Slider */}
      <Swiper
        spaceBetween={30}
        breakpoints={{
          320: { slidesPerView: 1, spaceBetween: 20 },
          768: { slidesPerView: 2, spaceBetween: 30 },
          1024: { slidesPerView: 3, spaceBetween: 30 },
        }}
        grabCursor={true}
        className="certificates-slider"
        modules={[Pagination]}
        pagination={{ clickable: true }}
        loop={true}
      >
        {certificates.map((cert, index) => (
          <SwiperSlide key={cert.id}>
            <CertificateCard
              title={cert.title}
              issuer={cert.issuer}
              date={cert.date}
              link={cert.link}
              about={cert.about}
              index={index}
              darkMode={darkMode}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Certificates;
