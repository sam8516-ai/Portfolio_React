import React from 'react';
import './CertificateCard.css';
import { motion } from 'framer-motion';

const CertificateCard = ({ title, issuer, date, link, index, darkMode, about }) => {
  const transition = {
    duration: 0.5,
    type: 'spring',
    delay: index * 0.2
  };

  return (
    <motion.div
      className={`certificate-card ${darkMode ? 'dark-mode' : ''}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={transition}
      viewport={{ once: true }}
    >
      <div className="certificate-content">
        <div className="certificate-header">
          <span className="certificate-icon">🏆</span>
          <span className="certificate-date">{date}</span>
        </div>
        <h3 className="certificate-title">{title}</h3>
        <p className="certificate-issuer">{issuer}</p>
        {about && <p className="certificate-about">{about}</p>}
        <a
          href={link} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="certificate-button"
        >
          View Certificate
          <span className="button-arrow">→</span>
        </a>
      </div>
    </motion.div>
  );
};

export default CertificateCard;
