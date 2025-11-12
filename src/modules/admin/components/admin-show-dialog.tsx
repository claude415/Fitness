import CustomDialog from "@/components/Dialog"

import { Button, FormControl, Grid, InputLabel, OutlinedInput } from "@mui/material"
import { SimpleForm, TextInput, ShowBase, Toolbar, DateInput } from "react-admin"
import FileUploadInput from '@/components/FileInput'
import AdminIcon from "./admin-icon"

const PlainTextField = ({ label, value }: { label: string, value: string}) => {
  return (
    <FormControl variant="outlined" disabled fullWidth>
      <InputLabel htmlFor="component-outlined">{label}</InputLabel>
      <OutlinedInput value={value} />
    </FormControl>
  )
}
export const AdminShowDialog = ({ onClose, record, onEdit }: { onClose?: () => void, record?: any,  onEdit?: () => void  }) => {
  const handleClose = () => {
    if (onClose) {
      onClose();
    }
  };

  const handleEdit = () => {
    handleClose();
    onEdit && onEdit();
  }
  

  return (
    <CustomDialog 
      handleClose={handleClose} 
      title={<div><AdminIcon/> {[record.firstName, record.lastName].join(' ')}</div>} 
      actions={[]}
    >
      <ShowBase 
        resource="admin_users"
        id={record.id}
      >
        <SimpleForm 
          toolbar={(
            <Toolbar className="dialog-tool-bar">
              <Button 
                variant="outlined" 
                onClick={handleEdit}
                className="secondary"
                sx={{
                  padding: '8px 14px',
                }}
              >
                Edit Details
              </Button>
              
              <Button 
                className="primary"
                sx={{ 
                  padding: '8px 14px',
                }}
                onClick={onClose}
              >
                Okay
              </Button>
            </Toolbar>
      )} 
        >
          <Grid container spacing={2} sx={{ paddingTop: '24px' }}>
            <Grid item xs={12} md={12}>
              <FileUploadInput disabled source="avatar" label="Avatar" placeholder="Please upload a cover image for your avatar ..." fullWidth previewUrl={record?.avatarUrls?.small}/>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextInput readOnly source="firstName" fullWidth placeholder="Enter first name"/>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextInput readOnly label="Surname" source="lastName" fullWidth placeholder="Enter last name"/>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextInput readOnly label="Email" source="email" fullWidth placeholder="example@email.com"/>
            </Grid>
            <Grid item xs={12} md={6}> 
              <DateInput source="startDate" label="Start Date" fullWidth readOnly />
            </Grid>
            <Grid item xs={12} md={6}> 
              <DateInput source="endDate" label="End Date" fullWidth readOnly />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextInput readOnly label="Contact" source="contactNumber" fullWidth placeholder="Enter contact number"/>
            </Grid>
            <Grid item xs={12} md={6}>
              <PlainTextField label="Role" value={record.role}/>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <PlainTextField label="Password" value="********"/>
            </Grid>
            <Grid item xs={12} md={6}> 
              <DateInput source="createdAt" label="Created On" fullWidth readOnly />
            </Grid>
            <Grid item xs={12} md={6}> 
              <DateInput source="lastActive" label="Last Active" fullWidth readOnly />
            </Grid>
            
            <Grid item xs={12} md={6}>
            <PlainTextField label="Time Zone" value={record.timezone}/>
            </Grid>
          </Grid>
        </SimpleForm>
      </ShowBase>
    </CustomDialog>
  );
};
