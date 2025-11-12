export const auth0Config = {
  domain: import.meta.env.VITE_AUTH0_DOMAIN || 'tenants-template.pixelforce.com.au',
  clientId: import.meta.env.VITE_AUTH0_CLIENT_ID || 'Z8kwnT0fialgdTfqMLPpdUQkcFFBrIEl',
  audience: import.meta.env.VITE_AUTH0_AUDIENCE || 'https://dev-a1l2plz7zxvitvzq.us.auth0.com/api/v2/',
  redirectUri: import.meta.env.VITE_AUTH0_REDIRECT_URI || 'http://localhost:5173/#/login',
  scope: 'openid profile email'
};