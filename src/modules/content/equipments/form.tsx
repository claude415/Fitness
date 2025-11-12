import { Button, Grid, Typography } from "@mui/material"
import { required, TextInput, ReferenceArrayInput, useRecordContext, Toolbar, SaveButton } from "react-admin"
import FileUploadInput from '@/components/FileInput'
import CharacterCountTextInput from "@/components/CharacterCountTextInput"
import { AutocompleteArrayInputWithDynamicPlaceholder } from '@/components/AutocompleteArrayWithPlaceholder';
import { CommonFormBase } from "@/components/CommonFormBase";
import { useTagChoices } from "../tags/tagChoices";
import { useSuccessDialog } from "@/hooks/useSuccessDialog";

export const CommonForm = (props: { type: 'edit' | 'create', handleClose?: () => void}) => {
  const { choices: tagChoices, isLoading: tagsLoading } = useTagChoices();
  const record = useRecordContext();
  const { openDialog, SuccessDialog } = useSuccessDialog();
  
  // Check if we have existing image URLs
  const hasExistingImage = record?.imageUrls && (
    record.imageUrls.small || 
    record.imageUrls.medium || 
    record.imageUrls.large || 
    record.imageUrls.original
  );
  
  // Conditional validation - only require if no existing URLs
  const imageValidation = hasExistingImage ? [] : [required()];

  const openSuccessDialog = () => {
      openDialog({
        icon: 'check-circle.svg',
        title: `Equipment has been successfully ${props.type === 'edit' ? 'Updated' : 'created'}.`,
        description: `Find this in your equipment library. You can add it to your equipment immediately.`,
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
          label={props.type === 'edit' ? 'Save Changes' : 'Publish Equipment'}
          type="button"
        />
      </Toolbar>
    )

  return (
    <CommonFormBase
      type={props.type}
      handleClose={props.handleClose}
      resource="equipments"
      title="Lorem ipsum dolor sit amet consectetur. Fermentum sodales."
      toolbar={toolbar}
      autoClose={false}
    >
      <Grid item xs={12} md={12}>
        <TextInput source="name" label="Equipment Name" fullWidth validate={required()} placeholder="Please enter a equipment name"/>
      </Grid>
      <Grid item xs={12} md={12}>
        <CharacterCountTextInput source="body" label="Description" validate={required()} fullWidth multiline placeholder="Enter a description..." maxLength={2000}/>
      </Grid>
      <Grid item xs={12} md={12}>
        <FileUploadInput source="image" label="Upload Image" validate={imageValidation} placeholder="Upload image here" fullWidth previewUrl={record?.imageUrls?.small}/>
        <Typography sx={{mt: '6px', fontSize: '14px'}}>This will be used to display what the equipment looks like</Typography>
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