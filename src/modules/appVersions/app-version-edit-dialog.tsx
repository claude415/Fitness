import CustomDialog from "@/components/Dialog"

import { Grid } from "@mui/material"
import { SimpleForm, TextInput, useRecordContext, EditBase, useRefresh } from "react-admin"
import { CustomCreateToolbar } from "@/components/CustomCreateToolBar"
import { useSuccessDialog } from "@/hooks/useSuccessDialog"

export const EditForm = (props: { handleClose: () => void}) => {
  const record = useRecordContext();

  return (
    <SimpleForm 
      toolbar={<CustomCreateToolbar type={'edit'} resource="app_versions" onCancel={props.handleClose} saveButtonText="Save Changes"/>} 
    >
      <Grid container spacing={2} sx={{ paddingTop: '24px' }}>
        <Grid item xs={12} md={12}>
          <TextInput source="iosMinimumVersionNumber" label="iOS Minimal Version" fullWidth placeholder="Please enter iOS minimal version"/>
        </Grid>
        <Grid item xs={12} md={12}>
          <TextInput source="androidMinimumVersionNumber" label="Android Minimal Version" fullWidth placeholder="Please enter Android minimal version"/>
        </Grid>
      </Grid>
    </SimpleForm>
  )
}


export const AdminEditDialog = ({ onClose, record }: { onClose?: () => void, record?: any  }) => {
  const { openDialog, SuccessDialog } = useSuccessDialog();
  const refresh = useRefresh();
  // const record = useRecordContext(oriRecord)
  const handleClose = () => {
    if (onClose) {
      onClose();
    }
  };
  
  const onSuccess = (data: any) => {
    refresh(); // Refresh the list data
    openDialog({
      title: 'App version has been successfully updated',
      description: `App version has been successfully updated`,
      onConfirm() {
        handleClose()
      },
    });
    
  };

  return (
    <CustomDialog 
      handleClose={handleClose} 
      title={<div>Edit App Minimal Version</div>} 
      actions={[]}
    >
      <EditBase 
        id={record.id}
        mutationMode="pessimistic"
        mutationOptions={{onSuccess}}>
        <EditForm handleClose={handleClose} />
        <SuccessDialog/>
      </EditBase>
    </CustomDialog>
  );
};
