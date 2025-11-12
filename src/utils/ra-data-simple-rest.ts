import { stringify } from 'query-string';
import { fetchUtils, DataProvider, UpdateParams, GetListParams } from 'ra-core';
import data from '../data.json'
import fakeRestDataProvider from "ra-data-fakerest";
import { customGetMany } from './custom-get-many';

// Extend GetListParams to include the 'q' parameter
interface ExtendedGetListParams extends GetListParams {
    q?: Record<string, any>;
}

// NOTICE!! just a customize version of ``ra-data-simple-rest``, which compatible for the backend restful dialect

// A Mock resource map, indices the resources need to be mock 
// defined in the ``<projectRoot>/.env.local``, it is ignore by git, you should create a new one if you need a mock logic
const mockResourcesMap = (import.meta.env.VITE_MOCK_RESOURCES || '').split('|').reduce((a, b: string) => {
    a[b] = true
    return a
}, {} as Record<string, boolean>)

const dataProviderMock = fakeRestDataProvider(data, true);

export default (
    apiUrl: string,
    httpClient = fetchUtils.fetchJson,
    countHeader: string = 'Content-Range'
): DataProvider => ({
    getList: (resource, params: ExtendedGetListParams) => {
        // ---- mock logic ----
        if (mockResourcesMap[resource]) { // means it is a mock resource, so mapped the data in the ``src/data.json``
            return dataProviderMock.getList(resource, params)
        }
        // ---- mock logic ----

        // Special handling for app_versions - use getOneForSpecial and wrap in array
        if (resource === 'app_versions') {
            return httpClient(`${apiUrl}/${resource}`).then(({ json }) => ({
                data: [json], // Wrap single object in array
                total: 1,
            }))
        }

        const { page, perPage } = params.pagination;
        // const { field, order } = params.sort;

        // const rangeStart = (page - 1) * perPage;
        // const rangeEnd = page * perPage - 1;

        // Extract q parameter from filter if it exists
        const { q: qParam, ...otherFilters } = params.filter || {};
        
        const query: Record<string, any> = {
            // sort: JSON.stringify([field, order]),
            // range: JSON.stringify([rangeStart, rangeEnd]),
            page: page,
            perPage,
            filter: JSON.stringify(otherFilters),
        };

        // Handle the 'q' parameter for special query formatting
        if (qParam) {
            Object.keys(qParam).forEach(key => {
                query[`q[${key}]`] = qParam[key];
            });
        }
        
        const url = `${apiUrl}/${resource}?${stringify(query)}`;
        // const options =
        //     countHeader === 'Content-Range'
        //         ? {
        //               // Chrome doesn't return `Content-Range` header if no `Range` is provided in the request.
        //               headers: new Headers({
        //                   Range: `${resource}=${rangeStart}-${rangeEnd}`,
        //               }),
        //           }
        //         : {};

        return httpClient(url, {}).then(({ headers, json }) => {
            // if (!headers.has(countHeader)) {
            //     throw new Error(
            //         `The ${countHeader} header is missing in the HTTP Response. The simple REST data provider expects responses for lists of resources to contain this header with the total number of results to build the pagination. If you are using CORS, did you declare ${countHeader} in the Access-Control-Expose-Headers header?`
            //     );
            // }
            return {
                data: json,
                total:
                    countHeader === 'Content-Range'
                        ? parseInt(
                              (headers.get('content-range') || '').split('/').pop() as string,
                              10
                          )
                        : parseInt(headers.get(countHeader.toLowerCase() || '') as string),
            };
        });
    },

    getOne: (resource, params) => {
        // ---- mock logic ----
        if (mockResourcesMap[resource]) { // means it is a mock resource, so mapped the data in the ``src/data.json``
            return dataProviderMock.getOne(resource, params)
        }
        // ---- mock logic ----
        return httpClient(`${apiUrl}/${resource}/${params.id}`).then(({ json }) => ({
            data: json,
        }))
    },
    getOneForSpecial: (resource: string) => {
        // ---- mock logic ----
        if (mockResourcesMap[resource]) { // means it is a mock resource, so mapped the data in the ``src/data.json``
            return dataProviderMock.getOne(resource, {id: undefined})
        }
        // ---- mock logic ----
        return httpClient(`${apiUrl}/${resource}`).then(({ json }) => ({
            data: json,
        }))
    },
    getMany: customGetMany(apiUrl, httpClient),

    getManyReference: (resource, params) => {
        // ---- mock logic ----
        if (mockResourcesMap[resource]) { // means it is a mock resource, so mapped the data in the ``src/data.json``
            return dataProviderMock.getManyReference(resource, params)
        }
        // ---- mock logic ----
        const { page, perPage } = params.pagination;
        const { field, order } = params.sort;

        const rangeStart = (page - 1) * perPage;
        const rangeEnd = page * perPage - 1;

        const query = {
            sort: JSON.stringify([field, order]),
            range: JSON.stringify([(page - 1) * perPage, page * perPage - 1]),
            filter: JSON.stringify({
                ...params.filter,
                [params.target]: params.id,
            }),
        };
        const url = `${apiUrl}/${resource}?${stringify(query)}`;
        const options =
            countHeader === 'Content-Range'
                ? {
                      // Chrome doesn't return `Content-Range` header if no `Range` is provided in the request.
                      headers: new Headers({
                          Range: `${resource}=${rangeStart}-${rangeEnd}`,
                      }),
                  }
                : {};

        return httpClient(url, options).then(({ headers, json }) => {
            if (!headers.has(countHeader)) {
                throw new Error(
                    `The ${countHeader} header is missing in the HTTP Response. The simple REST data provider expects responses for lists of resources to contain this header with the total number of results to build the pagination. If you are using CORS, did you declare ${countHeader} in the Access-Control-Expose-Headers header?`
                );
            }
            return {
                data: json,
                total:
                    countHeader === 'Content-Range'
                        ? parseInt(
                              (headers.get('content-range') || '').split('/').pop() as string,
                              10
                          )
                        : parseInt(headers.get(countHeader.toLowerCase() || '') as string),
            };
        });
    },

    update: (resource, params) => {
        // ---- mock logic ----
        if (mockResourcesMap[resource]) { // means it is a mock resource, so mapped the data in the ``src/data.json``
            return dataProviderMock.update(resource, params)
        }
        // ---- mock logic ----
        return httpClient(`${apiUrl}/${resource}/${params.id}`, {
            method: 'PUT',
            body: JSON.stringify(params.data),
        }).then(({ json }) => ({ data: json }))
    },
    updateForSpecial: (resource: string, params: UpdateParams) => {
        // ---- mock logic ----
        if (mockResourcesMap[resource]) { // means it is a mock resource, so mapped the data in the ``src/data.json``
            return dataProviderMock.update(resource, params)
        }
        // ---- mock logic ----
        return httpClient(`${apiUrl}/${resource}`, {
            method: 'POST',
            body: JSON.stringify(params.data),
        }).then(({ json }) => ({ data: json }))
    },

    // simple-rest doesn't handle provide an updateMany route, so we fallback to calling update n times instead
    updateMany: (resource, params) => {
        // ---- mock logic ----
        if (mockResourcesMap[resource]) { // means it is a mock resource, so mapped the data in the ``src/data.json``
            return dataProviderMock.updateMany(resource, params)
        }
        // ---- mock logic ----
        return Promise.all(
            params.ids.map(id =>
                httpClient(`${apiUrl}/${resource}/${id}`, {
                    method: 'PUT',
                    body: JSON.stringify(params.data),
                })
            )
        ).then(responses => ({ data: responses.map(({ json }) => json.id) }))
    },

    create: (resource, params) => {
        // ---- mock logic ----
        if (mockResourcesMap[resource]) { // means it is a mock resource, so mapped the data in the ``src/data.json``
            return dataProviderMock.create(resource, params)
        }
        // ---- mock logic ----
        return httpClient(`${apiUrl}/${resource}`, {
            method: 'POST',
            body: JSON.stringify(params.data),
        }).then(({ json }) => ({ data: json }))
    },
        
    delete: (resource, params) => {
        // ---- mock logic ----
        if (mockResourcesMap[resource]) { // means it is a mock resource, so mapped the data in the ``src/data.json``
            return dataProviderMock.delete(resource, params)
        }
        // ---- mock logic ----
        return httpClient(`${apiUrl}/${resource}/${params.id}`, {
            method: 'DELETE',
            headers: new Headers({
                'Content-Type': 'text/plain',
            }),
        }).then(({ json }) => ({ data: json }))
    },

    // simple-rest doesn't handle filters on DELETE route, so we fallback to calling DELETE n times instead
    deleteMany: (resource, params) => {
         // ---- mock logic ----
         if (mockResourcesMap[resource]) { // means it is a mock resource, so mapped the data in the ``src/data.json``
            return dataProviderMock.deleteMany(resource, params)
         }
        // ---- mock logic ----
        return Promise.all(
            params.ids.map(id =>
                httpClient(`${apiUrl}/${resource}/${id}`, {
                    method: 'DELETE',
                    headers: new Headers({
                        'Content-Type': 'text/plain',
                    }),
                })
            )
        ).then(responses => ({
            data: responses.map(({ json }) => json.id),
        }))
    },
});
