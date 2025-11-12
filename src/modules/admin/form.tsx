import { Grid } from "@mui/material"
import { required, TextInput, DateInput, email, PasswordInput } from "react-admin"
import { CommonFormBase } from "@/components/CommonFormBase";
import { SelectInputWithDynamicPlaceholder } from "@/components/SelectInputWithPlaceholder";
import { passwordWithConfirmationValidator, confirmPasswordValidator } from "@/utils/validators";

export const CommonForm = (props: { type: 'edit' | 'create', handleClose?: () => void}) => {

  return (
    <CommonFormBase
      type={props.type}
      handleClose={props.handleClose}
      resource="admin_users"
      autoClose={false}
    >
      <Grid item xs={12} md={6}>
        <TextInput source="firstName" fullWidth validate={required()}  placeholder="Enter first name"/>
      </Grid>
      <Grid item xs={12} md={6}>
        <TextInput label="Surname" source="lastName" fullWidth validate={required()} placeholder="Enter last name"/>
      </Grid>
      <Grid item xs={12} md={6}>
        <TextInput source="email" fullWidth validate={[required(), email()]} placeholder="example@email.com"/>
      </Grid>
      <Grid item xs={12} md={6}>
        <TextInput label="Contact" source="contactNumber" fullWidth placeholder="Enter contact number"/>
      </Grid>
      <Grid item xs={12} md={6}>
        <DateInput source="startDate" label="Start Date" fullWidth />
      </Grid>
      <Grid item xs={12} md={6}>
        <DateInput source="endDate" label="End Data" fullWidth />
      </Grid>
      <Grid item xs={12} md={6}>
        <SelectInputWithDynamicPlaceholder label="Role" source="role" placeholder={'Choose a role'} choices={[
          { id: 'ClientAdmin', name: 'ClientAdmin' },
          { id: 'SuperAdmin', name: 'SuperAdmin' },
        ]} fullWidth />
      </Grid>
      <Grid item xs={12} md={6}>
        <PasswordInput 
          label="Create New Password"
          source="password" 
          fullWidth 
          validate={[required(), passwordWithConfirmationValidator()]}
          placeholder="Create a password for the user"
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <PasswordInput 
          source="confirmPassword" 
          fullWidth 
          validate={confirmPasswordValidator()} 
          placeholder="Re-type password"
        />
      </Grid>
    </CommonFormBase>
  )
}