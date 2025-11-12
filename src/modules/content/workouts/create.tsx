import { Create, useNotify, useRedirect } from "react-admin"
import { CommonForm } from './form'
import CustomDialog from "@/components/Dialog"

interface CreateFormProps {
  handleClose?: () => void;
  onSuccess?: (data: any, variables: { resource?: string }) => void;
}

// Change this to accept a proper parameter
const CreateForm = ({ handleClose, onSuccess }: CreateFormProps) => {
  const notify = useNotify();
  const redirect = useRedirect();

  const defaultOnSuccess = (data: any, variables: { resource?: string }) => {
    notify('Workout successfully created', {type: 'success'});
    if (variables.resource) {
      redirect('edit', variables.resource, data.id);
    }
  };

  return (
    <Create mutationOptions={{onSuccess: onSuccess || defaultOnSuccess}}>
      <CommonForm type="create" handleClose={handleClose}/>
    </Create>
  )
}

interface WorkoutCreateProps {
  onClose?: () => void;
  onSuccess?: (data: any, variables: { resource?: string }) => void;
}

export const WorkoutCreate = (props: WorkoutCreateProps) => {
  const redirect = useRedirect();
  
  const handleClose = () => {
    // Method 1: Try the prop first (if it gets fixed)
    if (props.onClose && typeof props.onClose === 'function') {
      props.onClose();
      return;
    }
    
    // Method 2: Use React Admin redirect to properly navigate back
    redirect('list', 'workouts');
    
    // Method 3: Also dispatch the custom event to clean up list state
    const closeEvent = new CustomEvent('workoutCreateClose');
    document.dispatchEvent(closeEvent);
  };

  return (
    <CustomDialog 
      handleClose={handleClose}  
      title='Create Workout' 
      actions={[]}
    >
      <CreateForm handleClose={handleClose} onSuccess={props.onSuccess} />
    </CustomDialog>
  );
};