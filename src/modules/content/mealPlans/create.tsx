import { Create, useNotify, useRedirect } from "react-admin"
import { CommonForm } from './form'
import CustomDialog from "@/components/Dialog"

const CreateForm = ({ handleClose }: { handleClose?: () => void }) => {
  const notify = useNotify();
  const redirect = useRedirect();

  const onSuccess = (data: any, variables: { resource?: string }) => {
    notify('Meal Plan successfully created', {type: 'success'});
    if (variables.resource) {
      redirect('edit', variables.resource, data.id);
    }
  };

  return (
    <Create mutationOptions={{onSuccess}}>
      <CommonForm type="create" handleClose={handleClose}/>
    </Create>
  )
}

interface MealPlanCreateProps {
  onClose?: () => void;
}

export const MealPlanCreate = (props: MealPlanCreateProps) => {
  const redirect = useRedirect();
  
  const handleClose = () => {
    // Method 1: Try the prop first (if it gets fixed)
    if (props.onClose && typeof props.onClose === 'function') {
      props.onClose();
      return;
    }
    
    // Method 2: Use React Admin redirect to properly navigate back
    redirect('list', 'meal_plans');
    
    // Method 3: Also dispatch the custom event to clean up list state
    const closeEvent = new CustomEvent('mealPlanCreateClose');
    document.dispatchEvent(closeEvent);
  };

  return (
    <CustomDialog 
      handleClose={handleClose} 
      children={<CreateForm handleClose={handleClose} />} 
      title='Create Meal Plan' 
      actions={[]}
    />
  );
}; 