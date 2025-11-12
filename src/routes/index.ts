import DashboardResource from '@/modules/dashboard'
import AdminResource from '@/modules/admin'
import exerciseResource from '@/modules/content/exercises'
import programResource from '@/modules/content/programs'
import workoutResource from '@/modules/content/workouts'
import equipmentsResource from "@/modules/content/equipments"
import mealPlansResource from '@/modules/content/mealPlans'
import AppVersionsResource from '@/modules/appVersions'

type ResourceRoute = {
  routeName: string; // for match the endpoint api name
  name: string; // for match dataProvider name
  list?: any;
  edit?: any;
  create?: any;
  show?: any;
  icon?: any;
  recordRepresentation?: any
}

// register your resources here
const allResources: ResourceRoute[] = [
  DashboardResource,
  AdminResource,
  exerciseResource,
  programResource,
  workoutResource,
  equipmentsResource,
  mealPlansResource,
  AppVersionsResource
]

export const routeNameMap: { [prop: string]: ResourceRoute } = allResources.reduce((acc: any, item: any) => {
  acc[item.routeName] = item

  return acc
}, {})

export default allResources;
