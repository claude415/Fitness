import { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import {
  useSidebarState,
  Menu,
  MenuProps,
} from 'react-admin';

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

function getNestMenus(nestRoutes: INestRoute[]) {
  const ret: { [prop: INestRoute['routeName']]: boolean} = {}
  const recurs = (nestRoutes: INestRoute[]) => {
    nestRoutes.forEach((route) => {
      if (route.children && route.children.length > 0) {
        ret[route.routeName] = false
        recurs(route.children)
      }
    })
  }

  recurs(nestRoutes)

  return ret
}

export const MyMenu = ({ dense = false }: MenuProps) => {
  const [ open ] = useSidebarState();
  const { isLoading, availableResources } = useAvailableResources()
  const [ nestRoutes, setNestRoutes ] = useState<Array<INestRoute>>([])
  const [ nestMenus, setNestMenus ] = useState<{[prop: string]: boolean}>({})
  const [ availableMap, setAvailableMap ] = useState<{
    [prop: string]: INavItem
  }>({})

  useEffect(() => {
    const _availableMap = availableResources.reduce((acc: any, curr: any) => {
      acc[curr.routeName] = curr
      return acc
    }, {})


    const _nestRoutes = filterNodes(routes, _availableMap)
    setAvailableMap(_availableMap)
    setNestRoutes(_nestRoutes)
    setNestMenus(getNestMenus(_nestRoutes))
    
  }, [availableResources])

  const renderMenus = (nestRoutes: any, dense: any, level: any) => {
    return (
      <>
        {
          (nestRoutes || []).map((item: any, index: number) => {
            if (item.children && item.children.length > 0) {
              return (
                <SubMenu
                  key={index}
                  handleToggle={() => handleToggle(item.routeName)}
                  isOpen={nestMenus[item.routeName]}
                  name={item.routeName}
                  icon={item.icon}
                  dense={dense}
                  level={1}
                >
                  {renderMenus(item.children, dense, level+1)}
                </SubMenu>
              )
            } else {
              if (!availableMap[item.routeName]) return null
              return (
                <ResourceMenuItem
                  key={index}
                  routeName={availableMap[item.routeName].routeName}
                  name={availableMap[item.routeName].resourceName}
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
        width: open ? 300 : 50,
        marginTop: 0,
        marginBottom: 0,
        transition: theme =>
          theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
      }}
    >
      <div style={{ padding: '0 16px', fontSize: '24px', marginBottom: '40px' }}>Client Logo</div>
      {
        renderMenus(nestRoutes, dense, 1)
      }
    </Box>
  )
}
