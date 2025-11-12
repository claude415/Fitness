import { Button, Grid } from "@mui/material"
import { required, TextInput, ReferenceArrayInput, useRecordContext, DateInput, SaveButton, Toolbar, SelectInput, NumberInput } from "react-admin"
import CharacterCountTextInput from "@/components/CharacterCountTextInput"
import { AutocompleteArrayInputWithDynamicPlaceholder } from '@/components/AutocompleteArrayWithPlaceholder';
import { CommonFormBase } from "@/components/CommonFormBase";
import { usePlannerTypes } from "./getPlannerTypes";
import { SelectInputWithDynamicPlaceholder } from "@/components/SelectInputWithPlaceholder";
import { useTagChoices } from "../tags/tagChoices";
import FileUploadInput from '@/components/FileInput'
import { useSuccessDialog } from "@/hooks/useSuccessDialog";

export const CommonForm = (props: { type: 'edit' | 'create', handleClose?: () => void}) => {
  const record = useRecordContext()
  const { choices, isLoading: plannerTypeIsLoading } = usePlannerTypes();
  const { choices: tagChoices, isLoading: tagsLoading } = useTagChoices('programs/tag_categories');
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
        title: `Program has been successfully ${props.type === 'edit' ? 'Updated' : 'created'}.`,
        description: `Find this in your program library.`,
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
          label={props.type === 'edit' ? 'Save Changes' : 'Publish Program'}
          type="button"
        />
      </Toolbar>
    )

  return (
    <CommonFormBase
      type={props.type}
      handleClose={props.handleClose}
      resource="programs"
      title="Lorem ipsum dolor sit amet consectetur. Fermentum sodales."
      toolbar={toolbar}
      autoClose={false}
    >
      <Grid item xs={12} md={12}>
        <TextInput source="name" label="Program Name" fullWidth validate={required()} placeholder="Please enter a program name"/>
      </Grid>
      <Grid item xs={12} md={12}>
        <SelectInputWithDynamicPlaceholder source="plannerType" label="Program Frequency (Type)" choices={choices} isLoading={plannerTypeIsLoading} fullWidth validate={required()} placeholder="Choose from a list of options"/>
      </Grid>
      <Grid item xs={12} md={12}>
        <FileUploadInput source="image" label="Program cover image" validate={imageValidation} placeholder="Please upload a cover image for your program ..." fullWidth previewUrl={record?.imageUrls?.small}/>
      </Grid>
      {/* <Grid item xs={12} md={12}>
        <FileUploadInput source="video" label="Upload Program Video (optional)" placeholder="Please upload a video for your program ..." fullWidth previewUrl={record?.imageUrls?.small}/>
      </Grid> */}
      <Grid item xs={12} md={6}>
        <NumberInput 
          source="duration"
          label="Duration" 
          fullWidth 
          placeholder="Enter a duration..."
          validate={required()}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <SelectInputWithDynamicPlaceholder
          style={{ marginTop: '0px'}}
          source={ "durationUnit"} 
          fullWidth
          label="Unit"
          validate={required()}
          choices={[
            { id: 'day', name: 'Day'},
            { id: 'week', name: 'Week'},
            { id: 'month', name: 'Month'},
          ]} 
          placeholder="Select a unit..."
        />
      </Grid>
      <Grid item xs={12} md={12}>
        <CharacterCountTextInput source="body" label="Description" fullWidth validate={required()} multiline placeholder="Enter a description..." maxLength={2000}/>
      </Grid>
      <Grid item xs={12} md={12}>
        <ReferenceArrayInput perPage={9999} source="tagIds" reference="tags" label="Tags" fullWidth>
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