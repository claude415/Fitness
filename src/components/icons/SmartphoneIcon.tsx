import React from 'react';

const SmartphoneIcon: React.FC = () => (
  <img 
    src="/icons/Smartphone.svg" 
    alt="Smartphone" 
    style={{ 
      width: 20, 
      height: 20,
      filter: 'brightness(0) saturate(100%) invert(96%) sepia(13%) saturate(211%) hue-rotate(66deg) brightness(101%) contrast(96%)'
    }}
  />
);

export default SmartphoneIcon; 