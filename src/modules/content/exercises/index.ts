import { ExerciseList } from './list'
import { ExerciseCreate } from './create'
import { ExerciseEdit } from './edit'
import AccessibilityNewIcon from '@mui/icons-material/AccessibilityNew';
export const exercises = {
  routeName: 'Exercises',
  name: 'exercises',
  list: ExerciseList,
  create: ExerciseCreate,
  edit: ExerciseEdit,
  icon: AccessibilityNewIcon
}

export default exercises