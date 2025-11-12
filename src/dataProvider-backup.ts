// import simpleRestProvider from "ra-data-simple-rest";
// const endpoint = import.meta.env.VITE_SIMPLE_REST_URL;
import fakeRestDataProvider from "ra-data-fakerest";
import data from "./data.json";
// import { fetchUtils } from "react-admin";
// import {
//   CreateParams,
//   DataProvider,
//   UpdateParams,
//   fetchUtils,
// } from "react-admin";

export const dataProvider = fakeRestDataProvider(data, true);

// export const dataProvider = simpleRestProvider('/admin/api/', (url: string, options: any = {}) => {
//   if (!options.headers) {
//     options.headers = new Headers({ Accept: 'application/json' });
//   }
//   // add your own headers here
//   options.headers.set('X-Custom-Header', 'foobar');
//   return fetchUtils.fetchJson(url, options);
// })

// export const httpClient = (url, options = {}) => {
//   const userInfo = JSON.parse(localStorage.getItem("user"));
//   if (!options.headers) {
//     options.headers = new Headers({ Accept: "application/json" });
//   }

//   if (userInfo?.headers) {
//     Object.entries(userInfo.headers).forEach(([key, value]) => {
//       options.headers.set(key, value);
//     });
//   }
//   return fetchUtils.fetchJson(url, options);
// };

// export const baseDataProvider = simpleRestProvider(endpoint, httpClient);

// export const dataProvider: DataProvider = {
//   ...baseDataProvider,
//   create: (resource, params) => {
//     return httpClient(`${endpoint}/${resource}`, {
//       method: 'POST',
//       body: JSON.stringify(params.data),
//     }).then(({ json }) => ({ data: json }));
//   },
//   update: (resource, params) => {
//     return httpClient(`${endpoint}/${resource}/${params.id}`, {
//       method: 'PUT',
//       body: JSON.stringify(params.data),
//     }).then(({ json }) => ({ data: json }));
//   },
//   delete: (resource, params) => {
//     return httpClient(`${endpoint}/${resource}/${params.id}`, {
//       method: 'DELETE',
//     }).then(({ json }) => ({ data: json }));
//   },
//   getAvailableModules: () => {
//     return httpClient(`${endpoint}/available-modules`, {
//       method: 'GET',
//     }).then(({ json }) => ({
//       data: json,
//     }));
//   },
//   // ... rest of the methods ...
// };