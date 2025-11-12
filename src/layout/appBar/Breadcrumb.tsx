import styled from "@emotion/styled"
import allResources from '@/routes'
import routesForNavMenu, { type INestRoute } from '@/routes/routes'
import { Link, useLocation } from 'react-router-dom';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import pluralize from 'pluralize';
import { useGetOne } from 'react-admin';
import { useState, useEffect } from 'react';

const StyledBreadcrumb = styled.div`
  flex: 1;

  a {
    color: rgba(0, 0, 0, 0.4);
    text-decoration: none;
  }

  h2 {
    font-size: 24px;
    font-weight: 500;
    line-height: 32px;
    margin: 0;

  }
`

const findRoutePath = (
  routes: INestRoute[],
  target: string,
  path: string[] = []
): string[] => {
  for (const route of routes) {
    const newPath = [...path, route.routeName];
    
    if (route.routeName === target) {
      return newPath;
    }
    
    if (route.children) {
      const childPath = findRoutePath(route.children, target, newPath);
      if (childPath.length > 0) {
        return childPath;
      }
    }
  }
  return [];
};

const getRouteByPathName = (pathnames: string) => {
  for (let i = 0; i < allResources.length; i++) {
    const currentName = allResources[i].name
    const currentRouteName = allResources[i].routeName

    if (currentName === pathnames) {
      return [currentRouteName]
    }

    if (new RegExp(`^${currentName}/create$`).test(pathnames)) { // create
      return [currentRouteName, 'Create']
    }

    if (new RegExp(`^${currentName}/\\d+((?!/show$)|$)`).test(pathnames)) { // edit
      return [currentRouteName, 'Edit']
    }

    if (new RegExp(`^${currentName}/\\d+/show$`).test(pathnames)) { // show
      return [currentRouteName, 'Show']
    }
  }

  return []
}
export const Breadcrumb = () => {
  const location = useLocation();
  const [recordName, setRecordName] = useState<string | null>(null);
  
  const pathnames = location.pathname.split('/').filter((x) => x).join('/');
  const [moduleNavMenuName, rest] = getRouteByPathName(pathnames);
  
  const isEditPage = rest === 'Edit';
  
  // Extract resource name and ID directly from the URL
  const urlParts = location.pathname.split('/').filter(part => part);
  
  const resourcePath = urlParts.slice(0, -1).join('/'); // Get all parts except the last one (ID)
  const recordId = urlParts[urlParts.length - 1]; // Get the last part (ID)
  
  // Only try to fetch if the ID is numeric
  const isNumericId = recordId && /^\d+$/.test(recordId);
  // Fetch the record data if we're on an edit page and have an ID
  const { data: record, isLoading, error } = useGetOne(
    resourcePath,
    { id: isNumericId ? recordId : '0' },
    { 
      enabled: isEditPage && isNumericId,
      onError: (error) => {
        console.log('Error fetching record:', error);
        setRecordName(recordId);
      }
    }
  );
  
  // // Update the record name when data is loaded
  useEffect(() => {
    if (record) {
      // Try to find a suitable field for the name
      if (record.name) {
        setRecordName(record.name);
      } else if (record.title) {
        setRecordName(record.title);
      } else if (record.firstName || record.lastName) {
        setRecordName([record.firstName, record.lastName].join(' '));
      } else {
        setRecordName(recordId);
      }
    }
  }, [record]);
  
  if (!moduleNavMenuName) return <StyledBreadcrumb></StyledBreadcrumb>;

  const basePathArr = findRoutePath(routesForNavMenu, moduleNavMenuName, []);
  let pathArr;
  
  if (isEditPage && recordName) {
    pathArr = [...basePathArr, recordName];
  } else {
    pathArr = basePathArr.concat(rest ? rest : []);
  }

  return (
    <StyledBreadcrumb>
      <Breadcrumbs>{pathArr.map((it, index) => {
        // For the last item in the breadcrumb
        if (index === pathArr.length - 1) {
          return <a key={index} style={{ color: '#000' }}>
            {isEditPage && recordName ? recordName : pluralize.singular(it)}
          </a>;
        } 
        // For the second-to-last item when on edit page
        else if (isEditPage && index === pathArr.length - 2) {
          return <a key={index}>
            {pluralize.singular(it)}
          </a>;
        } 
        else {
          return <a key={index}>
            {it}
          </a>;
        }
        })}
      </Breadcrumbs>
      <div>
        <h2>
          {isEditPage && recordName 
            ? recordName
            : pluralize.singular(moduleNavMenuName)}
        </h2>
      </div>
    </StyledBreadcrumb>
  )
}