import { useGetList } from "react-admin";

export const useTagCategories = () => {
  const { data: tagCategoriesData, isLoading } = useGetList(
    'tag_categories',
  );

  return { tagCategoriesData, isLoading };
};

export default useTagCategories;