import * as React from 'react';
import { createElement } from 'react';
import DefaultIcon from '@mui/icons-material/ViewList';
import { useLocation } from 'react-router-dom';

import {
    useResourceDefinitions,
    useGetResourceLabel,
    useCreatePath,
} from 'ra-core';
import { MenuItemLink, useSidebarState } from 'react-admin';
import { Typography } from '@mui/material';

// import { MenuItemLink } from './MenuItemLink';


export const ResourceMenuItem = ({ 
  name, 
  routeName, 
  directToFirstChild = false,
  customName
}: { 
  name: string, 
  routeName?: string,
  directToFirstChild?: boolean,
  customName?: string
}) => {
    const resources = useResourceDefinitions();
    const getResourceLabel = useGetResourceLabel();
    const createPath = useCreatePath();
    const [ open ] = useSidebarState();
    const location = useLocation();

    // If directToFirstChild is true, we still need to check if the target resource exists
    if (!directToFirstChild && (!resources || !resources[name])) return null;
    if (directToFirstChild && (!resources || !resources[name])) return null;

    // Check if any child route is active for second-level menu items
    const isActive = directToFirstChild 

    return (
        <MenuItemLink
            to={createPath({
                resource: name,
                type: 'list',
            })}
            state={{ _scrollToTop: true }}
            primaryText={open && <Typography 
              fontSize={16} 
              color={'#26262B'} 
              fontWeight={400} 
              sx={{ textDecoration: isActive ? 'underline' : 'none' }}
            >
              {directToFirstChild ? customName : (customName || getResourceLabel(routeName || name, 2))}
            </Typography>}
            leftIcon={
                resources[name]?.icon ? (
                    createElement(resources[name].icon, { sx: {fontSize: 20} })
                ) : (
                    <DefaultIcon sx={{fontSize: 20}} />
                )
            }
        />
    );
};