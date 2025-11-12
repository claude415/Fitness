import * as React from 'react'
// import { LoadingIndicator, ToggleThemeButton } from 'react-admin'
import AppBar from './appBar/AppBar'
import { MyMenu } from './menu/Menu'
import styled from '@emotion/styled'
// import { ResourceMenuItem } from 'react-admin'
import { ResourceMenuItem } from './menu/MyResourceMenuItem'

const StylePXFLayout = styled.div`
  display: flex;
  height: 100%;

  > .pxf-layout_left {
  //  width: 300px;
   background-color: #f3f3f3;
    padding: 60px 0;
    overflow: auto;
    display: flex;
    flex-direction: column;

    > .flex1 {
      flex: 1;
    }

    > .setting-area {
      padding: 0 34px;

      .MuiTypography-root {
        text-decoration: none;
      }
    }
  }

  > .pxf-layout_container {
    flex: 1;
    padding: 60px 68px;
    overflow: auto;
  }
`
export const PXFLayout = ({ children }: { children?: React.ReactNode }) => (
  <StylePXFLayout>
    <div className="pxf-layout_left">
      <div className="flex1">
        <MyMenu/>
      </div>
      <div className="setting-area">
        <ResourceMenuItem
          routeName={'Settings'}
          name={'admin_users'}
          directToFirstChild={true}
          customName={'Settings'}
        />
      </div>
    </div>
    <div className="pxf-layout_container">
      <AppBar/>
      { children }
    </div>
  </StylePXFLayout>
)
