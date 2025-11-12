import { Create, useNotify, useRedirect } from "react-admin"
import { CommonForm } from './form'
import CustomDialog from "@/components/Dialog"

// Change this to accept a proper parameter
const CreateForm = ({ handleClose }: { handleClose?: () => void }) => {
  const notify = useNotify();
  const redirect = useRedirect();

  const onSuccess = (data: any, variables: { resource?: string }) => {
    notify('Equipment successfully created', {type: 'success'});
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

interface EquipmentCreateProps {
  onClose?: () => void;
}

export const EquipmentCreate = (props: EquipmentCreateProps) => {
  const redirect = useRedirect();
  
  const handleClose = () => {
    // Method 1: Try the prop first (if it gets fixed)
    if (props.onClose && typeof props.onClose === 'function') {
      props.onClose();
      return;
    }
    
    // Method 2: Use React Admin redirect to properly navigate back
    redirect('list', 'equipments');
    
    // Method 3: Also dispatch the custom event to clean up list state
    const closeEvent = new CustomEvent('equipmentCreateClose');
    document.dispatchEvent(closeEvent);
  };

  return (
    <CustomDialog 
      handleClose={handleClose} 
      children={<CreateForm handleClose={handleClose} />} 
      title='Create Equipment' 
      actions={[]}
    />
  );
};