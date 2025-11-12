import { useEffect, useState } from 'react';
import { usePermissions } from 'react-admin';
import allResources from '@/routes'

export type INavItem = {
  routeName: string,
  resourceName: string
};
export const useAvailableResources = () => {
  const { isLoading, permissions } = usePermissions();
  const [availableResources, setAvailableResources] = useState<INavItem[]>([]);

  useEffect(() => {
    if (!isLoading) {
      const routeMap = (permissions || []).reduce((acc: any, item: any) => {
        acc[item.name] = item

        return acc
      }, {});

      const formattedNavItems = allResources.filter(item => {
        return !!routeMap[item.routeName]
      }).map(item => {
        return {
          routeName:item.routeName,
          resourceName: item.name,
        }
      })
      setAvailableResources(formattedNavItems)
    } else {
      setAvailableResources([])
    }
  }, [isLoading, permissions])

  return { availableResources, isLoading }
  
};
