import { MealPlanList } from './list'
import { MealPlanCreate } from './create'
import { MealPlanEdit } from './edit'
import SaladIcon from '@/components/icons/SaladIcon';
export const mealPlans = {
  routeName: 'Meal Plans',
  name: 'meal_plans',
  list: MealPlanList,
  create: MealPlanCreate,
  edit: MealPlanEdit,
  icon: SaladIcon
}

export default mealPlans 