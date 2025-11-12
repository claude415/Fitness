import React from 'react';
import styled from '@emotion/styled';

// Define props interface
interface CustomIconProps extends React.HTMLAttributes<HTMLSpanElement> {
  filename: string;  // Required - the SVG filename without path or extension
  width?: string | number;
  height?: string | number;
  color?: string;
  fontSize?: string | number;
  sx?: Record<string, any>;
}

// Make the styled component accept dynamic props
const IconWrapper = styled.span<{
  $filename: string;
  $width?: string | number;
  $height?: string | number;
  $color?: string;
  $fontSize?: string | number;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${props => props.$width || '24px'};
  height: ${props => props.$height || '24px'};
  background-image: ${props => `url('/icons/${props.$filename}')`};
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
  
  ${props => props.$color && `
    filter: ${getColorFilter(props.$color)};
  `}
  
  font-size: ${props => props.$fontSize || 'inherit'};
`;

// Helper function to convert color to CSS filter
const getColorFilter = (color: string): string => {
  // For common colors, return appropriate filter
  if (color === 'primary') return 'invert(45%) sepia(99%) saturate(1631%) hue-rotate(205deg) brightness(97%) contrast(95%)';
  if (color === 'secondary') return 'invert(62%) sepia(11%) saturate(1234%) hue-rotate(143deg) brightness(92%) contrast(88%)';
  if (color === 'action') return 'opacity(0.54)';
  if (color === 'disabled') return 'opacity(0.38)';
  if (color === 'error') return 'invert(39%) sepia(89%) saturate(2929%) hue-rotate(337deg) brightness(96%) contrast(95%)';
  if (color === 'white' || color === '#ffffff') return 'brightness(0) saturate(100%) invert(100%)';
  if (color === 'black' || color === '#000000') return 'brightness(0) saturate(100%)';
  
  // For hex colors, a simplified approach
  if (color.startsWith('#')) {
    return `brightness(0) saturate(100%)`;
  }
  
  return '';
};

const CustomIcon: React.FC<CustomIconProps> = ({
  filename,
  width,
  height,
  color,
  fontSize,
  sx = {},
  style = {},
  ...props
}) => {
  // Combine style and sx props
  const combinedStyle = { ...style, ...sx };
  
  return (
    <IconWrapper
      $filename={filename}
      $width={width}
      $height={height}
      $color={color}
      $fontSize={fontSize}
      style={combinedStyle}
      {...props}
    />
  );
};

export default CustomIcon;