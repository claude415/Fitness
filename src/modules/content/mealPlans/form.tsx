import { Button, Grid, Typography } from "@mui/material"
import { required, TextInput, ReferenceArrayInput, useRecordContext, Toolbar, SaveButton } from "react-admin"
import CharacterCountTextInput from "@/components/CharacterCountTextInput"
import { AutocompleteArrayInputWithDynamicPlaceholder } from '@/components/AutocompleteArrayWithPlaceholder';
import { SelectInputWithDynamicPlaceholder } from '@/components/SelectInputWithPlaceholder';
import { CommonFormBase } from "@/components/CommonFormBase";
import { useTagChoices } from "../tags/tagChoices";
import { useSuccessDialog } from "@/hooks/useSuccessDialog";

export const CommonForm = (props: { type: 'edit' | 'create', handleClose?: () => void}) => {
  const record = useRecordContext()
  const { choices: tagChoices, isLoading: tagsLoading } = useTagChoices();
  const { openDialog, SuccessDialog } = useSuccessDialog();

  const statusChoices = [
    { id: 'draft', name: 'Draft' },
    { id: 'published', name: 'Published' },
    { id: 'archived', name: 'Archived' },
  ];

  const openSuccessDialog = () => {
      openDialog({
        icon: 'check-circle.svg',
        title: `Meal Plan has been successfully ${props.type === 'edit' ? 'Updated' : 'created'}.`,
        description: `Find this in your meal plan library. You can add it to your programs immediately.`,
        onConfirm() {
          props.handleClose && props.handleClose();
        },
      });
    }
  
    const toolbar = (
      <Toolbar className="dialog-tool-bar">
        <Button 
          variant="outlined" 
          onClick={props.handleClose}
          className="secondary"
        >
          Cancel
        </Button>
        
        <SaveButton 
          icon={<></>}
          className="secondary"
          transform={(data) => {
            const { tags, ...rest } = data;
            return { ...rest, status: 'draft' };
          }}
          mutationOptions={{
            onSuccess: () => {
              openSuccessDialog()
            },
          }}
          label="Save Draft"
          type="button"
        />
        <SaveButton 
          icon={<></>}
          className="primary"
          transform={(data) => {
            const { tags, ...rest } = data;
            return { ...rest, status: 'published' };
          }}
          mutationOptions={{
            onSuccess: () => {
              openSuccessDialog()
            },
          }}
          label={props.type === 'edit' ? 'Save Changes' : 'Publish Meal Plan'}
          type="button"
        />
      </Toolbar>
    )

  return (
    <CommonFormBase
      type={props.type}
      handleClose={props.handleClose}
      resource="meal_plans"
      title="Add or edit a meal plan."
      toolbar={toolbar}
      autoClose={false}
    >
      <Grid item xs={12} md={12}>
        <TextInput source="name" label="Meal Plan Name" fullWidth validate={required()} placeholder="Please enter a meal plan name"/>
      </Grid>
      <Grid item xs={12} md={12}>
        <TextInput source="codeName" label="Code Name" fullWidth placeholder="Enter a unique code name (e.g., keto_plan, mediterranean)"/>
      </Grid>
      <Grid item xs={12} md={12}>
        <CharacterCountTextInput source="body" label="Description" fullWidth validate={required()} multiline placeholder="Enter a description..." maxLength={2000}/>
      </Grid>
      <Grid item xs={12} md={12}>
        <ReferenceArrayInput source="tagIds" reference="tags" label="Tags" fullWidth>
          <AutocompleteArrayInputWithDynamicPlaceholder 
            source="tagIds" 
            label="Tags" 
            choices={tagChoices} 
            isLoading={tagsLoading}
            optionText="name" 
            placeholder="Please enter your tags separated by commas ..." 
          />
        </ReferenceArrayInput>
      </Grid>
      <SuccessDialog />
    </CommonFormBase>
  )
} 