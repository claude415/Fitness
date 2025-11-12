import {
  Edit,
  TabbedShowLayout,
} from 'react-admin';
import Profile from './components/profile';
// import Access from './components/access';
import SupportHelp from './components/support-help';
import StyledTabbedShowLayout from '@/components/StyledTabbedShowLayout';
export const AdminEdit = () => {
  return (
    <Edit mutationMode="pessimistic" sx={{ paddingTop: '28px' }}>
      <StyledTabbedShowLayout>
        <TabbedShowLayout.Tab label="Profile">
          <Profile/>
        </TabbedShowLayout.Tab>
        {/* <TabbedShowLayout.Tab label="Access" path="access">
          <Access/>
        </TabbedShowLayout.Tab> */}
        <TabbedShowLayout.Tab label="Brand" path="brand">
          <div>Brand</div>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Support/Help" path="support/help">
          <SupportHelp/>
        </TabbedShowLayout.Tab>
      </StyledTabbedShowLayout>
    </Edit>
  )
}
