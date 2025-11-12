// import * as React from 'react';
import { ReactNode, ComponentType } from 'react';
import {
  List,
  MenuItem,
  ListItemIcon,
  Collapse,
  Tooltip,
  ListItemText,
  Typography,
} from '@mui/material';
import ExpandMore from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { useTranslate, useSidebarState } from 'react-admin';

interface Props {
  dense: boolean;
  handleToggle: () => void;
  icon: ComponentType;
  isOpen: boolean;
  name: string;
  children: ReactNode;
  level: number;
}

const SubMenu = (props: Props) => {
  const { handleToggle, isOpen, name, icon, children, dense, level = 1 } = props;
  const translate = useTranslate();

  const MenuIcon = icon;

  const [sidebarIsOpen] = useSidebarState();

  const header = (
    <MenuItem dense={dense} onClick={handleToggle}>
      <ListItemIcon sx={{ minWidth: 5, }}>
        {/* { isOpen ? <ExpandMore/> : <MenuIcon sx={{ fontSize: 20 }}/> } */}
        <MenuIcon sx={{ fontSize: 20 }}/>
      </ListItemIcon>
      { sidebarIsOpen && (
        <ListItemText>
          <Typography fontSize={16} fontWeight={isOpen ? 700 : 400} color="#26262B" sx={{ textDecoration: isOpen ? 'underline' : 'none' }}>{name}</Typography>
        </ListItemText>
      ) }
      
      {/* {!isOpen ? <ExpandMore /> : <ExpandLessIcon/>} */}
    </MenuItem>
  );

  return (
    <div>
      {sidebarIsOpen || isOpen ? (
        header
      ) : (
        <Tooltip title={translate(name)} placement="right">
          {header}
        </Tooltip>
      )}
      <Collapse in={isOpen} timeout="auto" unmountOnExit>
        <List
          dense={dense}
          component="div"
          disablePadding
          sx={{
            '& .MuiMenuItem-root': {
              transition:
                'padding-left 195ms cubic-bezier(0.4, 0, 0.6, 1) 0ms',
              paddingLeft: theme =>
                sidebarIsOpen
                  ? theme.spacing(4 * level)
                  : theme.spacing(2 * level),
            },
          }}
        >
          {children}
        </List>
      </Collapse>
    </div>
  );
};

export default SubMenu;
