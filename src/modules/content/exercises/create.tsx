import { Create, useNotify, useRedirect } from "react-admin"
import { CommonForm } from './form'
import CustomDialog from "@/components/Dialog"

// Change this to accept a proper parameter
const CreateForm = ({ handleClose }: { handleClose?: () => void }) => {
  const notify = useNotify();
  const redirect = useRedirect();

  const onSuccess = (data: any, variables: { resource?: string }) => {
    notify('Exercise successfully created', {type: 'success'});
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

interface ExerciseCreateProps {
  onClose?: () => void;
}

export const ExerciseCreate = (props: ExerciseCreateProps) => {
  const redirect = useRedirect();
  
  const handleClose = () => {
    // Method 1: Try the prop first (if it gets fixed)
    if (props.onClose && typeof props.onClose === 'function') {
      props.onClose();
      return;
    }
    
    // Method 2: Use React Admin redirect to properly navigate back
    redirect('list', 'exercises');
    
    // Method 3: Also dispatch the custom event to clean up list state
    const closeEvent = new CustomEvent('exerciseCreateClose');
    document.dispatchEvent(closeEvent);
  };

  return (
    <CustomDialog 
      handleClose={handleClose}  
      title='Create Exercise'
      actions={[]}
    >
      <CreateForm handleClose={handleClose} />
    </CustomDialog>
  );
};