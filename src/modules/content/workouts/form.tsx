import { Button, Grid } from "@mui/material"
import { required, TextInput, ReferenceArrayInput, useGetList, SaveButton, Toolbar, useRecordContext } from "react-admin"
import CharacterCountTextInput from "@/components/CharacterCountTextInput"
import { AutocompleteArrayInputWithDynamicPlaceholder } from '@/components/AutocompleteArrayWithPlaceholder';
import { CommonFormBase } from "@/components/CommonFormBase";
import { SelectInputWithDynamicPlaceholder } from "@/components/SelectInputWithPlaceholder";
import { useTagChoices } from "../tags/tagChoices";
import { useSuccessDialog } from "@/hooks/useSuccessDialog";
import FileUploadInput from '@/components/FileInput'
import VideoAssetInput from '@/components/VideoAssetInput'

interface WorkoutType {
  id: string;
  name: string;
}

export const CommonForm = (props: { type: 'edit' | 'create', handleClose?: () => void}) => {
  const { data: workoutTypes, isLoading, error } = useGetList(
    'workouts/workout_types',
  );
  const { openDialog, SuccessDialog } = useSuccessDialog();
  const record = useRecordContext();
  const workoutTypeChoices = workoutTypes?.map((type: WorkoutType) => ({
    ...type,
    name: type.name
      .split('_')
      .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  })) || [];

  const { choices: tagChoices, isLoading: tagsLoading } = useTagChoices('workouts/tag_categories');
  // Check if we have existing image and video URLs
    const hasExistingImage = record?.imageUrls && (
      record.imageUrls.small || 
      record.imageUrls.medium || 
      record.imageUrls.large || 
      record.imageUrls.original
    );
    // const hasExistingVideo = record?.videoUrl;
    
    // Conditional validation - only require if no existing URLs
    const imageValidation = hasExistingImage ? [] : [required()];
    // const videoValidation = hasExistingVideo ? [] : [required()];

  const openSuccessDialog = () => {
    openDialog({
      icon: 'check-circle.svg',
      title: `Workout has been successfully ${props.type === 'edit' ? 'Updated' : 'created'}.`,
      description: `Find this in your workout library. You can add it to your programs immediately.`,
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
          label={props.type === 'edit' ? 'Save Changes' : 'Publish Exercise'}
          type="button"
        />
      </Toolbar>
    )
  

  return (
    <CommonFormBase
      type={props.type}
      handleClose={props.handleClose}
      resource="workouts"
      // title="Lorem ipsum dolor sit amet consectetur. Fermentum sodales."
      toolbar={toolbar}
      autoClose={false}
    >
      <Grid item xs={12} md={12}>
        <TextInput source="name" label="Workout Name" fullWidth validate={required()} placeholder="Please enter a workout name"/>
      </Grid>
      <Grid item xs={12} md={12}>
        <FileUploadInput source="image" label="Upload Workout Image" validate={imageValidation} placeholder="Please upload a cover image for your workout ..." fullWidth previewUrl={record?.imageUrls?.small}/>
      </Grid>
      <VideoAssetInput 
        uploadSource="video"
        urlSource="videoUrl"
        uploadLabel="Upload Workout Video (optional)"
        urlLabel="Video url"
        uploadPlaceholder="Please upload a video for your workout ..."
        urlPlaceholder="Please enter a video url for your exercise ..."
      />
      <Grid item xs={12} md={12}>
        <CharacterCountTextInput source="body" label="Description" validate={required()} fullWidth multiline placeholder="Enter a description..." maxLength={2000}/>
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
      <Grid item xs={12} md={12}>
        <SelectInputWithDynamicPlaceholder isLoading={isLoading} source="workoutType" choices={workoutTypeChoices} placeholder="Please select a workout type ..." fullWidth validate={required()}/>
      </Grid>
      <Grid item xs={12} md={12}>
        <TextInput source="duration" label="Duration" fullWidth validate={required()} placeholder="Please enter a workout duration"/>
      </Grid>
      <SuccessDialog />
    </CommonFormBase>
  )
}