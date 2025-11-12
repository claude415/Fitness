import { Card, CardContent, styled, type CardProps, type CardContentProps } from "@mui/material";
import CustomIcon from "./CustomIcon";
import React from "react";

const EditHeader = styled('div')(() => ({
  padding: '14px 0',
  display: 'flex',
  borderBottom: '1px solid #E5E5E5',
  minHeight: '56px',

  '& > .title-info': {
    fontSize: '20px',
    lineHeight: '28px',
    
    fontWeight: 700,
    flex: 1,
    position: 'relative',

    '& > *': {
      position: 'absolute',
      top: '50%',
      transform: 'translateY(-50%)',
    }
  },

  '& > span': {
    cursor: 'pointer',
  }
}))

type IGrayCardProps = {
  children?: React.ReactNode;
  title: string;
  onClick?: () => void;
  cardContentProps?: CardContentProps;
  cardProps?: CardProps;
  action?: React.ReactNode;
};

const GrayCard = ({ children, title, onClick, cardContentProps, cardProps, action }: IGrayCardProps) => {
  return (
    <Card {...cardProps}>
      <CardContent sx={{ padding: '24px' }} className="gray" {...cardContentProps}>
        <EditHeader>
          <div className="title-info">
            <span>{title}</span>
          </div>
          {
            onClick && <CustomIcon filename='SquarePen.svg' width='28px' height='28px' onClick={onClick} />
          }
          { action }
        </EditHeader>
        <div style={{ paddingTop: '24px' }}>
          { children }
        </div>
      </CardContent>
    </Card>
  )
}

export default GrayCard