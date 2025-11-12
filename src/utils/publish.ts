import { useDataProvider, useNotify, useRefresh, useResourceContext } from 'react-admin';

export const usePublish = () => {
  const dataProvider = useDataProvider();
  const notify = useNotify();
  const refresh = useRefresh();
  const currentResource = useResourceContext();

  const publish = async (record: any, resource?: string) => {
    console.log(resource || currentResource)
    const resourceType = (resource || currentResource).split('_')
                                                      .map(word => {
                                                        // Remove trailing 's' if present and word is longer than 1 character
                                                        let singular = word.length > 1 && word.endsWith('s') ? word.slice(0, -1) : word;
                                                        // Capitalize first letter
                                                        return singular.charAt(0).toUpperCase() + singular.slice(1);
                                                      })
                                                      .join(' ');
    try {
      const response = await dataProvider.update(
        resource || currentResource,
        { 
          id: record.id,
          data: { 
            ...record,
            status: 'published' 
          },
          previousData: record
        }
      );
      
      notify(`${resourceType} published successfully`, { type: 'success' });
      refresh();
      return response;
    } catch (error: any) {
      notify(`Error publishing record: ${error.message}`, { type: 'error' });
      throw error;
    }
  };

  return publish;
};
