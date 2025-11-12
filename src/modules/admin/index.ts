import { AdminList } from './list'
import { AdminCreate } from './create'
import { AdminEdit } from './edit'
// import SettingIcon from '@/components/icons/SettingIcon';
import Icon from './icon'

export const admins = {
  routeName: 'Settings',
  name: 'admin_users',
  list: AdminList,
  create: AdminCreate,
  edit: AdminEdit,
  icon: Icon
}

export default admins