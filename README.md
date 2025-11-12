# test-admin

## Installation

Install the application dependencies by running:

```sh
npm install
```

## Development

Start the application in development mode by running:

```sh
npm run dev
```

## Production

Build the application in production mode by running:

```sh
npm run build
```

## DataProvider

The included data provider use [ra-data-simple-rest](https://github.com/marmelab/react-admin/tree/master/packages/ra-data-simple-rest). It fits REST APIs using simple GET parameters for filters and sorting. This is the dialect used for instance in [FakeRest](https://github.com/marmelab/FakeRest).

You'll find an `.env` file at the project root that includes a `VITE_JSON_SERVER_URL` variable. Set it to the URL of your backend.

## Authentication

The included auth provider should only be used for development and test purposes.
You'll find a `users.json` file in the `src` directory that includes the users you can use.

You can sign in to the application with the following usernames and password:
- janedoe / password
- johndoe / password

## CSS Style Guide


To maintain consistency across the project, **prefer using the object-based syntax** when defining styles in `styled-components`. While template string (`styled.div`) syntax is allowed in certain cases, the object syntax is generally recommended.  

✅ **Preferred (Object Syntax)**  
```tsx
const StyledButton = styled('button')(({ theme }) => ({
  padding: '12px',
  borderRadius: '8px',
  backgroundColor: theme.colors.primary,
}));
```

❌ Avoid when possible (Template String Syntax)

```tsx
const StyledButton = styled.button`
  padding: 12px;
  border-radius: 8px;
  background-color: ${(props) => props.theme.colors.primary};
`;
```


## Tutorial

### theme configuration
you can configure the theme by editing the `src/themes/ThemeArgs.ts` file. Please note ``themeArgs``; if you simply wish to customize the theme, such as the theme color or font, you only need to modify it; 

however, if you want to make more in-depth customizations, you will need to alter the ``customDarkTheme`` and ``customLightTheme`` in the `src/themes/CustomTheme.ts`, and combine the [documentation of react-admin](https://marmelab.com/react-admin/AppTheme.html#writing-a-custom-theme) to accomplish this

### add new modules
####  1、add new module
The suggested folder structure for a module is as follows:
```javascript
myModule
  - components // for the components of the module
  - create.tsx // the create page
  - edit.tsx // the edit page
  - list.tsx // the list page
  - index.ts // the entry point
```

the ``index.ts`` like below:

```javascript
import { List } from './list'
import { Create } from './create'
import { Edit } from './edit'
export const myModule = {
  routeName: 'MyModule', // for match the route for backend
  name: 'myModule', // for match the resource
  list: List, // List page
  create: Create, // create page
  edit: Edit, // edit page
}

export default myModule
```

####   2、register the module in routes
since you've export the module in ``index.ts``, you can register it in ``src/routes/index.ts`` like below:
```javascript
import myModule from './modules/myModule'

// register your resources here
const allResources: ResourceRoute[] = [
  myModule,
]

```

#### 3、mock a navigation item
you can add a navigation item in ``src/data.json`` like below:

```javascript
...
  "navigation": [
    ...
    {
      "id": number,
      "name": "MyModule",
      "path": "/myModule"
    },
    ...
  ]
...
```
#### 3、mock a resource data for dataProvider
also in ``src/data.json``,like below:
```javascript
...
"myModule": [
    {
      "id": 1,
      "test_field": 1,
      ...
    },
    {
      "id": 1,
      "test_field": 2,
      ..
    },
  ],
...
```