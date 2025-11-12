import { EquipmentList } from './list'
import { EquipmentCreate } from './create'
import { EquipmentEdit } from './edit'
import ConstructionIcon from '@mui/icons-material/Construction';
export const equipments = {
  routeName: 'Equipments',
  name: 'equipments',
  list: EquipmentList,
  create: EquipmentCreate,
  edit: EquipmentEdit,
  icon: ConstructionIcon
}

export default equipments