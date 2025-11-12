import React from 'react';
import DumbbellIcon from '@/components/icons/DumbbellIcon';
import SaladIcon from '@/components/icons/SaladIcon';
import LibraryIcon from '@/components/icons/LibraryIcon';

export interface INestRoute {
  routeName: string
  icon?: React.ElementType,
  children?: Array<INestRoute>,
  hide?: boolean
}

const routesFormNavMenu: Array<INestRoute> = [
  {
    routeName: 'Dashboard'
  },
  {
    routeName: 'Library',
    icon: LibraryIcon,
    children: [
      {
        routeName: 'Fitness Programs',
        icon: DumbbellIcon,
        children: [
          { routeName: 'Programs' },
          { routeName: 'Workouts' },
          { routeName: 'Exercises' },
          { routeName: 'Equipments' },
        ]
      },
      {
        routeName: 'Nutrition',
        icon: SaladIcon,
        children: [
          { routeName: 'Meal Plans', icon: SaladIcon },
        ]
      },
    ]
  },
  {
    routeName: 'Minimal App Versions'
  },
  {
    routeName: 'Settings',
    hide: true
  },
]

export default routesFormNavMenu
