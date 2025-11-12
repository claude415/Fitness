import { useGetList } from "react-admin";

export const useTags = (endpoint: string = 'tags') => {
  const { data: tagsData, isLoading } = useGetList(
    endpoint,
  );

  return { tagsData, isLoading };
};

export default useTags;