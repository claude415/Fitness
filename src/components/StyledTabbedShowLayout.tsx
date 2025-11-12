import { TabbedShowLayout, type TabbedShowLayoutProps } from "react-admin";
import { themeArgs } from '@/themes/ThemeArgs';
const StyledTabbedShowLayout = (props: TabbedShowLayoutProps) => {
  return (
    <TabbedShowLayout sx={{
      padding: '0 !important',
      '& .MuiTabs-root': {
          minHeight: 'unset',
          transform: 'translateY(1px)'
          // borderBottom: `1px solid ${themeArgs.light.borderLight}`,
          // '& .MuiTabs-flexContainer': {
          //   gap: '16px',
          // }
        },
        '& .MuiTabs-indicator': {
          display: 'none',
        },
        '& .MuiTab-root': {
          textTransform: 'none',
          // padding: '0',
          fontSize: '16px',
          fontWeight: 400,
          color: themeArgs.light.gray.blackTransparent40,
          minHeight: 'unset',
          padding: '6px 12px',
          minWidth: 'unset',
          '&.Mui-selected': {
            color: themeArgs.light.gray.black,
            borderBottom: `1px solid ${themeArgs.light.gray.black}`,
            fontWeight: 700,
          },
        },
        '& .RaTabbedShowLayout-content': {
          padding: '10px 0',
        }
    }}>
      { props.children }
    </TabbedShowLayout>
  );
};

export default StyledTabbedShowLayout;