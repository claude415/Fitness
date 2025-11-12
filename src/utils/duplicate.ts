import { useDataProvider, useNotify, useRefresh, useResourceContext } from 'react-admin';

export const useDuplicate = () => {
  const dataProvider = useDataProvider();
  const notify = useNotify();
  const refresh = useRefresh();
  const currentResource = useResourceContext();

  const duplicate = async (record: any, resource?: string) => {
    const resourceType = (resource || currentResource).split('_')
                                                      .map(word => {
                                                        // Remove trailing 's' if present and word is longer than 1 character
                                                        let singular = word.length > 1 && word.endsWith('s') ? word.slice(0, -1) : word;
                                                        // Capitalize first letter
                                                        return singular.charAt(0).toUpperCase() + singular.slice(1);
                                                      })
                                                      .join(' ');
    try {
      const response = await dataProvider.create(
        `${resource || currentResource}/duplicate`,
        { data: record }
      );
      
      notify(`${resourceType} duplicated successfully`, { type: 'success' });
      refresh();
      return response;
    } catch (error: any) {
      notify(`Error duplicating record: ${error.message}`, { type: 'error' });
      throw error;
    }
  };

  return duplicate;
};
