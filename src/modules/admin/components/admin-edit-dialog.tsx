import CustomDialog from "@/components/Dialog"

import { FormControl, Grid, InputLabel, Link, OutlinedInput } from "@mui/material"
import { required, SimpleForm, TextInput, email, PasswordInput, useRecordContext, EditBase } from "react-admin"
import { CustomCreateToolbar } from "@/components/CustomCreateToolBar"
import { SelectInputWithDynamicPlaceholder } from "@/components/SelectInputWithPlaceholder"
import FileUploadInput from '@/components/FileInput'
import { TIMEZONE_NO_DUPLICATE } from '@/data/index'
import AdminIcon from "./admin-icon"
import { useSuccessDialog } from "@/hooks/useSuccessDialog"
import { passwordWithConfirmationValidator, confirmPasswordValidator } from "@/utils/validators"
import { useState } from "react"

export const EditForm = (props: { handleClose: () => void}) => {
  const record = useRecordContext();
  const [showCreateNewPassword, setShowCreateNewPassword] = useState<boolean>(false)


  return (
    <SimpleForm 
      toolbar={<CustomCreateToolbar type={'edit'} resource="admin_users" onCancel={props.handleClose} saveButtonText="Save Changes"/>} 
    >
      <Grid container spacing={2} sx={{ paddingTop: '24px' }}>
        <Grid item xs={12} md={12}>
          <FileUploadInput source="avatar" label="Avatar" placeholder="Please upload a cover image for your avatar ..." fullWidth previewUrl={record?.avatarUrls?.small}/>
        </Grid>
        <Grid item xs={12} md={6}>
          <TextInput source="firstName" fullWidth validate={required()} placeholder="Enter first name"/>
        </Grid>
        <Grid item xs={12} md={6}>
          <TextInput label="Surname" source="lastName" fullWidth validate={required()} placeholder="Enter last name"/>
        </Grid>
        <Grid item xs={12} md={6}>
          <TextInput label="Email" source="email" fullWidth validate={[required(), email()]} placeholder="example@email.com"/>
        </Grid>
        <Grid item xs={12} md={6}>
          <TextInput label="Contact" source="contactNumber" fullWidth placeholder="Enter contact number"/>
        </Grid>
        <Grid item xs={12} md={6}>
          <SelectInputWithDynamicPlaceholder label="Role" source="role" placeholder={'Choose a role'} choices={[
            { id: 'ClientAdmin', name: 'ClientAdmin' },
            { id: 'SuperAdmin', name: 'SuperAdmin' },
          ]} fullWidth />
        </Grid>
        
        <Grid item xs={12} md={6}>
          <SelectInputWithDynamicPlaceholder source="timezone" placeholder={'Choose a timezone'} choices={TIMEZONE_NO_DUPLICATE.map((item) => {
            return {
              id: item[0],
              name: item[0]  + `(GMT ${item[1]})`
            }
          })} fullWidth />
        </Grid>

        <Grid item xs={12} md={6}>
          <FormControl variant="outlined" disabled fullWidth>
            <InputLabel htmlFor="component-outlined">Current Password</InputLabel>
            <OutlinedInput value="********" />
          </FormControl>
          <Link 
            sx={{ lineHeight: '22px', pt: '6px', display: 'block', cursor: 'pointer' }}
            onClick={() => setShowCreateNewPassword(!showCreateNewPassword)}
          >
            Create new password for this admin user
          </Link>
        </Grid>
        
        <Grid item xs={12} md={12} sx={{ pt: '0 !important' }}></Grid>
        {
          showCreateNewPassword && (<>
            <Grid item xs={12} md={6}>
              <PasswordInput 
                source="password" 
                label="Create New Password"
                fullWidth 
                placeholder="Create a password for the user"
                validate={[passwordWithConfirmationValidator()]}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <PasswordInput label="Re-type New Password" source="confirmPassword" fullWidth validate={confirmPasswordValidator()} placeholder="Re-type password"/>
            </Grid>
          </>)
        }
        
      </Grid>
    </SimpleForm>
  )
}


export const AdminEditDialog = ({ onClose, record }: { onClose?: () => void, record?: any  }) => {
  const { openDialog, SuccessDialog } = useSuccessDialog();
  // const record = useRecordContext(oriRecord)
  const handleClose = () => {
    if (onClose) {
      onClose();
    }
  };
  
  const onSuccess = (data: any) => {
    openDialog({
      title: 'Admin information has been successfully Updated',
      description: `Find updated information for ${data.firstName + ' ' + data.lastName} in their ID Overview. This should be instant.`,
      onConfirm() {
        console.log('success')
        handleClose()
      },
    });
    
  };

  return (
    <CustomDialog 
      handleClose={handleClose} 
      title={<div><AdminIcon/> {[record.firstName, record.lastName].join(' ')}</div>} 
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
