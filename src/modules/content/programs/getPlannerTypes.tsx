// src/hooks/usePlannerTypes.ts
import { useGetList } from 'react-admin';

export const usePlannerTypes = () => {
  const { data, isLoading, error } = useGetList('programs/planner_types', {});

  return {
    choices: data?.map(item => ({
      id: item.id,
      name: item.name.split('_').map((word: string) => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
    })) || [],
    isLoading,
    error,
  };
};