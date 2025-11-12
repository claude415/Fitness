import { AdminContext, AdminUI, CustomRoutes, defaultI18nProvider, Loading, Resource } from "react-admin";
import * as CustomTheme from '@/themes/CustomTheme';
import '@/themes/CustomClasses.css';
import { Route } from "react-router-dom";
import { EditPageProvider } from './contexts/EditPageContext';

import { PXFLayout } from '@/layout/Layout';
import { dataProvider } from "./dataProvider";
import { authProvider } from "./authProvider";
import { LoginPage } from './modules/login'
import allResources from "./routes";
import { useAvailableResources } from "./hooks/useAvailableResources";

const resMap = allResources.reduce((a: any, b) => {
  a[b.routeName] = b;
  return a
}, {})


export const App = () => {
  return (
    <EditPageProvider>
      <AdminContext
        dataProvider={dataProvider}
        authProvider={authProvider}
        i18nProvider={defaultI18nProvider}
        lightTheme={CustomTheme.customLightTheme}
        darkTheme={CustomTheme.customDarkTheme}
        defaultTheme="light"
      >
          <AsyncResources />
      </AdminContext>
    </EditPageProvider>
  )
}

function AsyncResources() {
  const { availableResources } = useAvailableResources();
  
  return (
      <AdminUI
        ready={Loading}
        layout={PXFLayout}
        loginPage={LoginPage}
        requireAuth
      >
          {
            (availableResources || []).map((res) => {
              // eslint-disable-next-line no-unused-vars
              const { routeName, ...rest} = resMap[res.routeName];
              return <Resource {...rest} key={res.resourceName} />
            })
          }
      </AdminUI>
  );
}
