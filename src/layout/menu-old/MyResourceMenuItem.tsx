import * as React from 'react';
import { createElement } from 'react';
import DefaultIcon from '@mui/icons-material/ViewList';

import {
    useResourceDefinitions,
    useGetResourceLabel,
    useCreatePath,
} from 'ra-core';
import { MenuItemLink, useSidebarState } from 'react-admin';
import { Typography } from '@mui/material';

// import { MenuItemLink } from './MenuItemLink';


export const ResourceMenuItem = ({ name, routeName }: { name: string, routeName?: string }) => {
    const resources = useResourceDefinitions();
    const getResourceLabel = useGetResourceLabel();
    const createPath = useCreatePath();
    const [ open ] = useSidebarState();
    if (!resources || !resources[name]) return null;
    return (
        <MenuItemLink
            to={createPath({
                resource: name,
                type: 'list',
            })}
            state={{ _scrollToTop: true }}
            primaryText={open && <Typography fontSize={16} color={'#000'}>{getResourceLabel(routeName || name, 2)}</Typography>}
            leftIcon={
                resources[name].icon ? (
                    createElement(resources[name].icon, { sx: {fontSize: 20} })
                ) : (
                    <DefaultIcon sx={{fontSize: 20}} />
                )
            }
        />
    );
};