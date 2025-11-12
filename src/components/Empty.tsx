import React from "react";
import styled from "@emotion/styled"
import InboxIcon from '@mui/icons-material/Inbox';

const EmptyContainer = styled.div`
  padding: 20px;
  text-align: center;
  width: 100%;

  > .icon-container {
    margin-bottom: 10px;
  }

  .description-container {
    color: #999;
    font-size: 14px;
  }

  .create-button-container {
    margin-top: 20px;
  }

`

type IProps = {
  description?: string;
  icon?: React.ReactNode;
  createButton?: React.ReactNode;
}
export default function Empty(props: IProps) {
  return (
    <EmptyContainer>
      <div className="icon-container">
        {
          props.icon ? props.icon : <InboxIcon style={{fontSize: '108px', color: '#999'}}/>
        }
      </div>
      <div className="description-container">
        {
          props.description || "No data found"
        }
      </div>
      {
        props.createButton && <div className="create-button-container">
          {
            props.createButton
          }
        </div>
      }
    </EmptyContainer>
  )
}