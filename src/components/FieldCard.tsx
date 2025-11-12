import { styled } from "@mui/material";
import React from "react";

const FieldCard = styled('div')(() => ({
  display: 'flex',
  flexDirection: 'column',
  flexFlow: 'wrap',
}));

const StyleFieldItem = styled('div')(() => ({
  width: '100%',
  overflow: 'hidden',
  marginBottom: '21px',

  '&:last-child': {
    marginBottom: '0'
  },
  

  '&.half': {
    width: '50%'
  },
  '&.percent-50': {
    width: '50%'
  },
  '&.percent-33': {
    width: '33.33%'
  },
  '&.percent-25': {
    width: '25%'
  },
  '& > .field-label': {
    fontSize: '14px',
    lineHeight: '22px',
    color: '#666666'
  },
  '& > .field-value': {
    fontSize: '18px',
    lineHeight: '25px',
    marginTop: '4px'
  }
}))

type IFieldItemProps = { 
  label: string | React.ReactNode, 
  value: string | React.ReactNode, 
  percent?: number, 
  half?: true,
  style?: React.CSSProperties,
}
export const FieldItem = ({ label, value, half, percent, style }: IFieldItemProps) => (
  <StyleFieldItem className={`${half ? 'half' : ''} ${percent ? `percent-${percent}` : ''}`} style={style}>
    <div className="field-label">{label}</div>
    <div className="field-value">{value}</div>
  </StyleFieldItem>
);

export default FieldCard;