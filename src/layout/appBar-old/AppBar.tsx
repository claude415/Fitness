// import * as React from 'react';
import { AppBar, TitlePortal, LoadingIndicator, ToggleThemeButton } from 'react-admin';
import { Box, useMediaQuery, Theme } from '@mui/material';

import { themeArgs } from '@/themes/ThemeArgs';

const ToolBar = () => {
  return (
    <>
      <LoadingIndicator />
      <ToggleThemeButton />
    </>
  )
}
const CustomAppBar = () => {
    const isLargeEnough = useMediaQuery<Theme>(theme =>
        theme.breakpoints.up('sm')
    );
    return (
        <AppBar color="secondary" toolbar={<ToolBar/>}>
            <TitlePortal />
            { isLargeEnough && <img src={themeArgs.common.logo} alt="logo" style={{ maxHeight: 30 }} /> }
            {isLargeEnough && <Box component="span" sx={{ flex: 1 }} />}
        </AppBar>
    );
};

export default CustomAppBar;
