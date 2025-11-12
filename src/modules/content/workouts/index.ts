import { WorkoutList } from './list'
import { WorkoutCreate } from './create'
import { WorkoutEdit } from './edit'
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
export const workouts = {
  routeName: 'Workouts',
  name: 'workouts',
  list: WorkoutList,
  create: WorkoutCreate,
  edit: WorkoutEdit,
  icon: FitnessCenterIcon,
}

export default workouts