import { useLocation, Link } from 'react-router-dom';
import routesForNavMenu from '@/routes/routes';
import allResources from '@/routes';
import { Box, Tabs, Tab, styled } from '@mui/material';
import { themeArgs } from '@/themes/ThemeArgs';
import { useState, useEffect } from 'react';
import pluralize from 'pluralize';

// Styled component for the tabs container
const StyledTabs = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  margin: '28px auto 28px',
  '& .MuiTabs-root': {
    minHeight: 'unset',
    borderBottom: `1px solid ${themeArgs.light.borderLight}`,
    '& .MuiTabs-flexContainer': {
      gap: '16px',
      height: '36px'
    },
    '& .MuiTabs-scroller': {
      overflow: 'auto !important', // Override the default overflow: hidden
      scrollbarWidth: 'none', // Firefox
      '&::-webkit-scrollbar': {
        display: 'none', // Chrome, Safari, Edge
      },
    }
  },
  '& .MuiTabs-indicator': {
    display: 'none',
  },
  '& .MuiTab-root': {
    textTransform: 'none',
    padding: '0 12px',
    fontSize: '16px',
    fontWeight: 400,
    color: themeArgs.light.gray.blackTransparent40,
    minHeight: 'unset',
    minWidth: 'unset',
    '&.Mui-selected': {
      color: themeArgs.light.gray.black,
      borderBottom: `1px solid ${themeArgs.light.gray.black}`,
      fontWeight: 700,
    },
  },
});

// Function to find the current route and its siblings
const findCurrentRouteAndSiblings = (
  routes: typeof routesForNavMenu,
  resourcePath: string
): { currentRoute: string; siblings: { name: string; path: string }[]; parentPath: string[] } | null => {
  if (!resourcePath) return null;
  
  // Extract the base resource name (without nested paths)
  const resourceName = resourcePath.split('/')[0];
  
  // Find the resource in allResources
  const resource = allResources.find(r => r.name === resourcePath || r.name === resourceName);
  if (!resource) return null;
  
  // Find the route in the navigation menu
  const findInRoutes = (
    routes: any[],
    routeName: string,
    parentPath: string[] = []
  ): { route: any; siblings: any[]; parentPath: string[] } | null => {
    for (const route of routes) {
      // Check if this is the route we're looking for
      if (route.routeName === routeName) {
        return {
          route,
          siblings: routes,
          parentPath
        };
      }
      
      // Check children if they exist
      if (route.children && route.children.length > 0) {
        const result = findInRoutes(route.children, routeName, [...parentPath, route.routeName]);
        if (result) return result;
      }
    }
    return null;
  };
  
  const result = findInRoutes(routesForNavMenu, resource.routeName);
  
  if (!result) return null;
  
  // Map siblings to paths
  const siblings = result.siblings
    .filter(sibling => {
      // Find the corresponding resource to get the path
      const siblingResource = allResources.find(r => r.routeName === sibling.routeName);
      return siblingResource !== undefined; // Only include siblings that have a corresponding resource
    })
    .map(sibling => {
      // Find the corresponding resource to get the path
      const siblingResource = allResources.find(r => r.routeName === sibling.routeName);
      return {
        name: sibling.routeName,
        path: siblingResource ? `/${siblingResource.name}` : '#'
      };
    });
  
  return {
    currentRoute: resource.routeName,
    siblings,
    parentPath: result.parentPath
  };
};

export const HeaderLinks = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x).join('/');
  const [routeInfo, setRouteInfo] = useState<ReturnType<typeof findCurrentRouteAndSiblings>>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  useEffect(() => {
    // Use the resource from context instead of trying to parse it from the path
    if (pathnames) {
      const info = findCurrentRouteAndSiblings(routesForNavMenu, pathnames);
      setRouteInfo(info);
      
      if (info) {
        const index = info.siblings.findIndex(s => s.name === info.currentRoute);
        setCurrentIndex(index !== -1 ? index : 0);
      }
    }
  }, [pathnames]);
  
  // If no siblings or only one sibling, don't render tabs
  if (!routeInfo || routeInfo.siblings.length <= 1) {
    return null;
  }

  // Check if this is a top-level route (no parent path)
  if (routeInfo.parentPath.length === 0) {
    return null;
  }
  
  return (
    <StyledTabs>
      <Tabs 
        value={currentIndex}
        indicatorColor="primary"
        textColor="primary"
        variant="scrollable"
        scrollButtons={false}
      >
        {routeInfo.siblings.map((sibling, index) => (
          <Tab
            key={sibling.name}
            label={pluralize.singular(sibling.name)}
            component={Link}
            to={sibling.path}
          />
        ))}
      </Tabs>
    </StyledTabs>
  );
};