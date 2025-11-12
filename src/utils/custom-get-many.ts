import { DataProvider, GetManyParams } from 'ra-core';
import { fetchUtils } from 'ra-core';

export const customGetMany = (
    apiUrl: string,
    httpClient = fetchUtils.fetchJson
) => {
    return async (resource: string, params: GetManyParams) => {
        // Get the getOne function from the data provider
        const getOne = async (id: string | number) => {
            const url = `${apiUrl}/${resource}/${id}`;
            const { json } = await httpClient(url);
            return json;
        };

        // Fetch each record individually using getOne
        const promises = params.ids.map(id => getOne(id));
        
        try {
            // Wait for all requests to complete
            const results = await Promise.all(promises);
            
            // Return the combined results in the format expected by react-admin
            return {
                data: results
            };
        } catch (error) {
            console.error('Error in customGetMany:', error);
            throw error;
        }
    };
};
