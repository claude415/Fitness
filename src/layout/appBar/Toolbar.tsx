import styled from "@emotion/styled"
import { useLogout, useAuthProvider } from "react-admin";
import { Button, Menu, MenuItem, MenuProps } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import LogoutIcon from '@mui/icons-material/Logout';
import React, { useState, useEffect } from "react";
const StyledToolBar = styled.div`
  display: flex;
  text-align: right;
  gap: 15px;
  align-items: flex-end;

  > .toolbar_icon-button {
    // display: inline-block;
    width: 40px;
    height: 40px;
    line-height: 40px;
    border-radius: 50%;
    border: 1px solid rgba(0, 0, 0, 0.1);
    padding: 10px;
    position: relative;
    cursor: pointer;

    &.dotted::before {
     content: '';
     position: absolute;
     width: 6px;
     height: 6px;
     border-radius: 50%;
     right: 10px;
     top: 10px;
     background-color: #d00000;
     z-index: 9;
    }

    > svg {
     width: 20px;
     height: 20px;
     position: absolute;
     left: 50%;
     top: 50%;
     transform: translate(-50%, -50%);
    }
  }

  > .toolbar_user-info {
   width: 113px;
   border-radius: 8px;
   height: 40px;
   font-size: 16px;
   padding: 0 10px;
   text-align: left;
  }
`
const StyledMenu = styled((props: MenuProps) => (
  <Menu
    elevation={0}
    anchorOrigin={{
      vertical: 'bottom',
      horizontal: 'right',
    }}
    transformOrigin={{
      vertical: 'top',
      horizontal: 'right',
    }}
    {...props}
  />
))(() => ({
  '& .MuiPaper-root': {
    marginTop: 10,
    borderRadius: 6,
    minWidth: 180,
    boxShadow:
      'rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px',
    '& .MuiMenu-list': {
      padding: '4px 0',
    },
    '& .MuiMenuItem-root': {
      '& .MuiSvgIcon-root': {
        fontSize: '18px',
        marginRight: '10px'
      },
    },
  },
}));

export const ToolBar = () => {
  const authProvider = useAuthProvider();
  const [identity, setIdentity] = useState<any>(null);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const logout = useLogout();
  
  useEffect(() => {
    if (authProvider && authProvider.getIdentity) {
      authProvider.getIdentity()
        .then((result: any) => {
          setIdentity(result);
        })
        .catch((error: any) => {
          console.error('Failed to get identity:', error);
        });
    }
  }, [authProvider]);
  
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleClose();
    logout();

  }
  const userInfo = identity || {};
  return (
    <StyledToolBar>
      <div className="toolbar_icon-button dotted">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M11.125 10C11.125 10.2225 11.059 10.44 10.9354 10.625C10.8118 10.8101 10.6361 10.9542 10.4305 11.0394C10.225 11.1245 9.99875 11.1468 9.78052 11.1034C9.56229 11.06 9.36184 10.9529 9.2045 10.7955C9.04717 10.6382 8.94002 10.4377 8.89662 10.2195C8.85321 10.0013 8.87549 9.77508 8.96064 9.56951C9.04578 9.36394 9.18998 9.18824 9.37498 9.06463C9.55999 8.94101 9.7775 8.87503 10 8.87503C10.2984 8.87503 10.5845 8.99356 10.7955 9.20453C11.0065 9.41551 11.125 9.70166 11.125 10ZM5.875 8.87503C5.6525 8.87503 5.43499 8.94101 5.24998 9.06463C5.06498 9.18824 4.92078 9.36394 4.83564 9.56951C4.75049 9.77508 4.72821 10.0013 4.77162 10.2195C4.81502 10.4377 4.92217 10.6382 5.0795 10.7955C5.23684 10.9529 5.43729 11.06 5.65552 11.1034C5.87375 11.1468 6.09995 11.1245 6.30552 11.0394C6.51109 10.9542 6.68679 10.8101 6.8104 10.625C6.93402 10.44 7 10.2225 7 10C7 9.70166 6.88147 9.41551 6.6705 9.20453C6.45952 8.99356 6.17337 8.87503 5.875 8.87503ZM14.125 8.87503C13.9025 8.87503 13.685 8.94101 13.5 9.06463C13.315 9.18824 13.1708 9.36394 13.0856 9.56951C13.0005 9.77508 12.9782 10.0013 13.0216 10.2195C13.065 10.4377 13.1722 10.6382 13.3295 10.7955C13.4868 10.9529 13.6873 11.06 13.9055 11.1034C14.1238 11.1468 14.35 11.1245 14.5555 11.0394C14.7611 10.9542 14.9368 10.8101 15.0604 10.625C15.184 10.44 15.25 10.2225 15.25 10C15.25 9.70166 15.1315 9.41551 14.9205 9.20453C14.7095 8.99356 14.4234 8.87503 14.125 8.87503ZM19.75 10C19.7504 11.6833 19.3149 13.3381 18.486 14.8032C17.6572 16.2683 16.4631 17.4938 15.02 18.3605C13.577 19.2272 11.9341 19.7055 10.2514 19.7489C8.56863 19.7923 6.9033 19.3993 5.4175 18.6082L2.22531 19.6722C1.96102 19.7604 1.6774 19.7731 1.40624 19.7092C1.13509 19.6452 0.887113 19.5069 0.69011 19.3099C0.493108 19.1129 0.354864 18.8649 0.290873 18.5938C0.226882 18.3226 0.239673 18.039 0.327812 17.7747L1.39187 14.5825C0.696389 13.2749 0.307935 11.8261 0.255998 10.3459C0.20406 8.8658 0.490005 7.39328 1.09213 6.04015C1.69425 4.68703 2.59672 3.48885 3.73105 2.53658C4.86537 1.58431 6.20173 0.902976 7.63869 0.544287C9.07565 0.185598 10.5754 0.158985 12.0242 0.466468C13.473 0.773952 14.8327 1.40745 16.0001 2.31888C17.1675 3.2303 18.1119 4.3957 18.7616 5.72662C19.4114 7.05753 19.7494 8.51898 19.75 10ZM18.25 10C18.2496 8.73452 17.9582 7.48606 17.3981 6.35123C16.838 5.2164 16.0244 4.22562 15.0201 3.45556C14.0159 2.6855 12.8479 2.15678 11.6067 1.91033C10.3654 1.66388 9.08405 1.70628 7.86178 2.03428C6.63951 2.36227 5.50909 2.96705 4.55796 3.80183C3.60682 4.63662 2.86049 5.67902 2.37668 6.8484C1.89288 8.01778 1.68458 9.28279 1.7679 10.5455C1.85122 11.8083 2.22393 13.035 2.85719 14.1307C2.91034 14.2226 2.94334 14.3249 2.954 14.4306C2.96467 14.5363 2.95276 14.643 2.91906 14.7438L1.75 18.25L5.25625 17.081C5.33262 17.0549 5.41275 17.0416 5.49344 17.0416C5.62516 17.0418 5.7545 17.0767 5.86844 17.1428C7.12263 17.8685 8.54581 18.251 9.99479 18.2519C11.4438 18.2528 12.8674 17.8721 14.1225 17.1481C15.3776 16.424 16.4199 15.3821 17.1445 14.1273C17.869 12.8725 18.2503 11.449 18.25 10Z" fill="black"/>
        </svg>
      </div>
      <div className="toolbar_icon-button dotted">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.7927 14.2454C17.2724 13.3491 16.4989 10.8132 16.4989 7.50098C16.4989 5.51185 15.7087 3.6042 14.3022 2.19768C12.8957 0.791153 10.988 0.000976563 8.99891 0.000976562C7.00979 0.000976563 5.10214 0.791153 3.69561 2.19768C2.28909 3.6042 1.49891 5.51185 1.49891 7.50098C1.49891 10.8141 0.724538 13.3491 0.204226 14.2454C0.0713545 14.4732 0.000914339 14.7321 8.84153e-06 14.9958C-0.000896656 15.2596 0.0677647 15.5189 0.199068 15.7477C0.330372 15.9764 0.519675 16.1665 0.747887 16.2988C0.976099 16.431 1.23515 16.5008 1.49891 16.501H5.32485C5.49789 17.3477 5.95806 18.1086 6.62754 18.6551C7.29702 19.2016 8.1347 19.5001 8.99891 19.5001C9.86312 19.5001 10.7008 19.2016 11.3703 18.6551C12.0398 18.1086 12.4999 17.3477 12.673 16.501H16.4989C16.7626 16.5006 17.0215 16.4308 17.2496 16.2984C17.4777 16.1661 17.6669 15.976 17.7981 15.7473C17.9292 15.5185 17.9978 15.2593 17.9969 14.9956C17.9959 14.7319 17.9255 14.4731 17.7927 14.2454ZM8.99891 18.001C8.53374 18.0008 8.08005 17.8565 7.70029 17.5879C7.32052 17.3193 7.03335 16.9395 6.87829 16.501H11.1195C10.9645 16.9395 10.6773 17.3193 10.2975 17.5879C9.91777 17.8565 9.46408 18.0008 8.99891 18.001ZM1.49891 15.001C2.22079 13.7597 2.99891 10.8835 2.99891 7.50098C2.99891 5.90968 3.63105 4.38355 4.75627 3.25834C5.88149 2.13312 7.40762 1.50098 8.99891 1.50098C10.5902 1.50098 12.1163 2.13312 13.2416 3.25834C14.3668 4.38355 14.9989 5.90968 14.9989 7.50098C14.9989 10.8807 15.7752 13.7569 16.4989 15.001H1.49891Z" fill="black"/>
        </svg>
      </div>
      <Button
        id="demo-customized-button"
        variant="outlined"
        disableElevation
        onClick={handleClick}
        endIcon={<KeyboardArrowDownIcon />}
        sx={{ height: '40px', lineHeight: '40px', width: 'auto', minWidth: '113px' }}
      >
        { userInfo?.nickname || (userInfo?.first_name + ' ' + userInfo?.last_name) }
      </Button>
      <StyledMenu
        id="demo-customized-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        <MenuItem onClick={handleLogout} disableRipple>
          <LogoutIcon/> Logout
        </MenuItem>
      </StyledMenu>
    </StyledToolBar>
  )
}