import { useTagCategories } from "../tag_categories/getTagCategories";
import { useTags } from "./getTags";

export const useTagChoices = (endpoint?: string) => {
  const { tagCategoriesData, isLoading: tagCategoriesLoading } = useTagCategories();
  const { tagsData, isLoading: tagsLoading } = useTags(endpoint);
  
  let tagChoices: { id: any; name: string }[];
  if (endpoint) {
    // Handle nested structure: categories with tags arrays
    tagChoices = tagsData?.flatMap((category: any) => 
      category.tags?.map((tag: any) => ({
        id: tag.id,
        name: `${category.name} - ${tag.name}`
      })) || []
    ) || [];
  } else {
    // Handle original flat structure
    tagChoices = tagsData?.map(tag => {
      const category = tagCategoriesData?.find(cat => cat.id === tag.tagCategoryId);
      return {
        id: tag.id,
        name: category ? `${category.name} - ${tag.name}` : tag.name
      };
    }) || [];
  }

  return {
    choices: tagChoices,
    isLoading: tagCategoriesLoading || tagsLoading
  };
};