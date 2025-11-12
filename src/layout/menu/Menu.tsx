import { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import {
  useSidebarState,
  Menu,
  MenuProps,
} from 'react-admin';
import { useLocation } from 'react-router-dom';

import routes, { type INestRoute } from '@/routes/routes'
import { INavItem, useAvailableResources } from '@/hooks/useAvailableResources';
import SubMenu from './SubMenu';
import { ResourceMenuItem } from './MyResourceMenuItem'

// TODO: add typescript types (wait for the backend API schema definition provide)
function filterNodes(nodes: any, avaMap: any) {
  return nodes.map((node: any) => {
    var children = node.children ? filterNodes(node.children, avaMap) : [];

    if (children.length > 0 || avaMap[node.routeName]) {
      return {
        ...node,
        children: children
      };
    }

    return null;
  }).filter((node: any) => node !== null);
}

function getNestMenus(nestRoutes: INestRoute[], currentPath: string, availableMap: { [prop: string]: INavItem }) {
  const ret: { [prop: INestRoute['routeName']]: boolean} = {}
  
  const checkPathMatch = (route: INestRoute) => {
    // For leaf nodes (no children), check if path starts with the resource
    if (!route.children || route.children.length === 0) {
      // Get the resource name from availableMap
      const resourceName = availableMap[route.routeName]?.resourceName;
      if (resourceName) {
        return currentPath.startsWith(`/${resourceName}`);
      }
      // Fallback to route name if no resource mapping found
      const routePath = `/${route.routeName.split(' ')[0].toLowerCase()}`;
      return currentPath.startsWith(routePath);
    }
    
    // For parent nodes, check if any child matches
    if (route.children) {
      return route.children.some(child => {
        const resourceName = availableMap[child.routeName]?.resourceName;
        if (resourceName) {
          return currentPath.startsWith(`/${resourceName}`);
        }
        // Fallback to route name if no resource mapping found
        const childPath = `/${child.routeName.split(' ')[0].toLowerCase()}`;
        return currentPath.startsWith(childPath);
      });
    }
    
    return false;
  };

  const recurs = (nestRoutes: INestRoute[]) => {
    nestRoutes.forEach((route) => {
      if (route.children && route.children.length > 0) {
        // Check if any child route matches the current path
        const hasMatchingChild = route.children.some(child => checkPathMatch(child));
        // If a child matches, the parent should be open
        ret[route.routeName] = hasMatchingChild;
        recurs(route.children);
      }
    });
  };

  recurs(nestRoutes);
  return ret;
}

export const MyMenu = ({ dense = false }: MenuProps) => {
  const [ open ] = useSidebarState();
  const { isLoading, availableResources } = useAvailableResources()
  const [ nestRoutes, setNestRoutes ] = useState<Array<INestRoute>>([])
  const [ nestMenus, setNestMenus ] = useState<{[prop: string]: boolean}>({})
  const [ availableMap, setAvailableMap ] = useState<{
    [prop: string]: INavItem
  }>({})
  const location = useLocation();

  useEffect(() => {
    const _availableMap = availableResources.reduce((acc: any, curr: any) => {
      acc[curr.routeName] = curr
      return acc
    }, {})

    const _nestRoutes = filterNodes(routes, _availableMap)
    setAvailableMap(_availableMap)
    setNestRoutes(_nestRoutes)
    setNestMenus(getNestMenus(_nestRoutes, location.pathname, _availableMap))
    
  }, [availableResources])

  useEffect(() => {
    const _availableMap = availableResources.reduce((acc: any, curr: any) => {
      acc[curr.routeName] = curr
      return acc
    }, {})

    const _nestRoutes = filterNodes(routes, _availableMap)
    setNestMenus(getNestMenus(_nestRoutes, location.pathname, _availableMap))
    
  }, [location.pathname])

  const renderMenus = (nestRoutes: any, dense: any, level: any) => {
    return (
      <>
        {
          (nestRoutes || []).map((item: any, index: number) => {
            if (item.hide) return  null
            if (item.children && item.children.length > 0) {
              // Find any available child to determine if this menu item should be active
              const hasAvailableChild = item.children.some((child: any) => availableMap[child.routeName]);
              // For level 2 items with children, render as a clickable item that navigates to first child
              if (level === 2 && !!hasAvailableChild) {
                // Get the first available child for navigation
                const firstAvailableChild = item.children.find((child: any) => availableMap[child.routeName]);
                
                return (
                  <ResourceMenuItem
                    key={index}
                    routeName={availableMap[firstAvailableChild.routeName].routeName}
                    name={availableMap[firstAvailableChild.routeName].resourceName}
                    directToFirstChild={true}
                    customName={item.routeName}
                  />
                );
              }
              
              // For level 1 items, render as submenu
              return (
                <SubMenu
                  key={index}
                  handleToggle={() => handleToggle(item.routeName)}
                  isOpen={nestMenus[item.routeName]}
                  name={item.routeName}
                  icon={item.icon}
                  dense={dense}
                  level={level}
                >
                  {renderMenus(item.children, dense, level+1)}
                </SubMenu>
              )
            } else {
              // For items without children, render them at their current level
              if (!availableMap[item.routeName]) return null;
              return (
                <ResourceMenuItem
                  key={index}
                  routeName={availableMap[item.routeName].routeName}
                  name={availableMap[item.routeName].resourceName}
                  customName={item.routeName}
                />
              )
            }
          })
        }
      </>
    )
  }


  const handleToggle = (id: string) => {
    setNestMenus({
      ...nestMenus,
      [id]: !nestMenus[id]
    })
  }

  if (isLoading) return (<div>loading</div>)

  return (
    <Box
      sx={{
        width: open ? 370 : 50,
        marginTop: 0,
        marginBottom: 0,
        padding:  open ? '0 34px' : 0,
        transition: theme =>
          theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
      }}
    >
      <div style={{ padding: '0 16px', fontSize: '24px', marginBottom: '110px' }}>Client Logo</div>
      {
        renderMenus(nestRoutes, dense, 1)
      }
    </Box>
  )
}
