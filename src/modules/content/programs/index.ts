import { ProgramList } from './list'
import { ProgramCreate } from './create'
import { ProgramEdit } from './edit'
import DumbbellIcon from '@/components/icons/DumbbellIcon';
export const programs = {
  routeName: 'Programs',
  name: 'programs',
  list: ProgramList,
  create: ProgramCreate,
  edit: ProgramEdit,
  icon: DumbbellIcon
}

export default programs