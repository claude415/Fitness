import { Create, useRedirect } from "react-admin"
import { CommonForm } from './form'
import CustomDialog from "@/components/Dialog"
import AdminIcon from "./components/admin-icon";
import { useSuccessDialog } from "@/hooks/useSuccessDialog";

interface AdminCreateProps {
  onClose?: () => void;
}

export const AdminCreate = (props: AdminCreateProps) => {
  const { openDialog, SuccessDialog } = useSuccessDialog();
  const redirect = useRedirect();
  
  const handleClose = () => {
    // Method 1: Try the prop first (if it gets fixed)
    if (props.onClose && typeof props.onClose === 'function') {
      props.onClose();
      return;
    }
    
    // Method 2: Use React Admin redirect to properly navigate back
    redirect('list', 'admin_users');
    
    // Method 3: Also dispatch the custom event to clean up list state
    const closeEvent = new CustomEvent('adminCreateClose');
    document.dispatchEvent(closeEvent);
  };

  const onSuccess = (data: any) => {
    
    openDialog({
      title: 'User has been sent an email invitation.',
      description: `Once ${data.firstName} has accepted your invitation they will have access to this CMS.`,
      onConfirm() {
        handleClose();
      },
    });
  };

  return (
    <CustomDialog 
      handleClose={handleClose} 
      title={<><AdminIcon/> Create New Admin</>} 
      actions={[]}
    >
      <Create mutationOptions={{onSuccess}}>
        <CommonForm type="create" handleClose={handleClose}/>
      </Create>
      <SuccessDialog />
    </CustomDialog>
  );
};
