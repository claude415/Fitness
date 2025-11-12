import simpleRestProvider from "@/utils/ra-data-simple-rest";
import { fetchUtils } from 'react-admin'
import { camelToSnake, camelToSnakeDeep, snakeToCamelDeep } from '@/utils'

function camel2SnakeForUrl(url: string) {
  const specialKey = 'perPage' // perPage is the only valid camelCase key
  const search = url.split('?')[1]
  const path = url.split('?')[0]
  if (!search) return url

  const urlSearchParams = new URLSearchParams(search)
  Array.from(urlSearchParams).forEach(([key, value]) => {
    if (key !== specialKey) {
      let valueObj = undefined
      try {
        valueObj = JSON.parse(value)
      } catch(e) {
        // do nothing
      }

      urlSearchParams.delete(key)

      if (typeof valueObj === 'object') {
        urlSearchParams.set(camelToSnake(key), JSON.stringify(camelToSnakeDeep(valueObj)))
      } else {
        urlSearchParams.set(camelToSnake(key), value)
      }

    }
  })

  return path + '?' + urlSearchParams.toString()
}

export const dataProvider =  simpleRestProvider('/admin/api', (url: string, options: any = {}) => {
  if (!options.headers) {
    options.headers = new Headers({ Accept: 'application/json' });
  }

  type ICustomHeader = 'access-token' | 'token-type' | 'client' | 'expiry' | 'uid';
  // eslint-disable-next-line no-unused-vars
  let authInfo: { [prop in ICustomHeader]: string } = {
    'access-token': '',
    'token-type': '',
    client: '',
    expiry: '',
    uid: '',
  }

  try {
    authInfo = JSON.parse(localStorage.getItem('user') as string).headers
  } catch(e) {
    // do nothing
  }

  // add your own headers here
  options.headers.set('access-token', authInfo['access-token'])
  options.headers.set('token-type', authInfo['token-type'])
  options.headers.set('client', authInfo['client'])
  options.headers.set('expiry', authInfo['expiry'])
  options.headers.set('uid', authInfo['uid'])
  // Add ngrok bypass header to skip browser warning
  options.headers.set('ngrok-skip-browser-warning', 'true')
  return fetchUtils.fetchJson(camel2SnakeForUrl(url), {
    ...options,
    body: (() => {
      let bodyObj = undefined
      try {
        bodyObj = JSON.parse(options.body)
      } catch(e) {
        // do nothing
      }

      return bodyObj ? JSON.stringify(camelToSnakeDeep(bodyObj)) : undefined
    })()
  })
  .then(response => {
    return {
      ...response,
      json: snakeToCamelDeep(response.json)
    }
  })
  .catch(e => {
    // Check if error has body and errors before processing
    if (e.body && e.body.errors) {
      const errors = e.body.errors
      if (typeof errors === 'object') {
        // now the backend errors are available, but some of errors are not strings, if they are arrays, get the first item as error message
        Object.keys(errors).forEach(key => {
          if (Array.isArray(errors[key])) {
            errors[key] = errors[key][0]
          }
        })
      }
    }
  
    
    return Promise.reject(e)
  });
})