import { useState } from "react"
import { Create, useNotify, useRefresh, useRedirect } from "react-admin"
import { CommonForm } from './form'
import CustomDialog from "@/components/Dialog"

// Change this to accept a proper parameter
const CreateForm = ({ handleClose, resourceId, resource }: { handleClose?: () => void, resourceId?: number, resource?: string }) => {
  const notify = useNotify();
  const refresh = useRefresh();

  const onSuccess = (data: any, variables: { resource?: string }) => {
    notify('Section successfully created', {type: 'success'});
    refresh();
  };

  const transform = (data: any) => {
    if (!resourceId) return data;
    return {
      ...data,
      contentId: resourceId
    };
  };

  return (
    <Create 
      resource="workout_sections" 
      mutationOptions={{onSuccess}}
      transform={transform}
    >
      <CommonForm type="create" handleClose={handleClose}/>
    </Create>
  )
}

interface SectionCreateProps {
  onClose?: () => void;
  resourceId?: number;
  resource?: string;
}

export const SectionCreate = (props: SectionCreateProps) => {
  const redirect = useRedirect();
  
  const handleClose = () => {
    // Method 1: Try the prop first (if it gets fixed)
    if (props.onClose && typeof props.onClose === 'function') {
      props.onClose();
      return;
    }
    
    // Method 2: Use React Admin redirect to properly navigate back
    redirect('list', 'sections');
    
    // Method 3: Also dispatch the custom event to clean up list state
    const closeEvent = new CustomEvent('sectionCreateClose');
    document.dispatchEvent(closeEvent);
  };

  return (
    <CustomDialog 
      handleClose={handleClose} 
      title='Add a Section' 
      actions={[]}
    >
      <CreateForm handleClose={handleClose} resourceId={props.resourceId} resource={props.resource} />
    </CustomDialog>
  );
};