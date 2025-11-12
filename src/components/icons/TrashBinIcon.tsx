import React from 'react';

interface TrashBinIconProps {
  fontSize?: number;
}

const TrashBinIcon: React.FC<TrashBinIconProps> = ({ fontSize = 24 }) => {
  return (
    <img 
      src="/icons/TrashBin.svg" 
      alt="Delete" 
      style={{ width: fontSize + 'px', height: fontSize }}
    />
  );
};

export default TrashBinIcon;
