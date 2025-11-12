import { Grid, Button, Stack, Divider } from "@mui/material"
import { required, TextInput, ReferenceArrayInput, useRecordContext, Toolbar, SaveButton, useSaveContext, ArrayInput, useDelete, useArrayInput, SelectInput } from "react-admin"
import FileUploadInput from '@/components/FileInput'
import VideoAssetInput from '@/components/VideoAssetInput'
import CharacterCountTextInput from "@/components/CharacterCountTextInput"
import { AutocompleteArrayInputWithDynamicPlaceholder } from '@/components/AutocompleteArrayWithPlaceholder';
import { CommonFormBase } from "@/components/CommonFormBase";
import { useTagChoices } from "../tags/tagChoices";
import { useSuccessDialog } from "@/hooks/useSuccessDialog";
import { useFormContext, useFieldArray, useWatch } from "react-hook-form";
import { ExerciseSelector } from '../sections/exerciseAutoComplete'
import { useEffect } from "react";
import { useMeasurementTypes } from "../sections/measurementTypesSelector";

export const CommonForm = (props: { type: 'edit' | 'create', handleClose?: () => void}) => {
  const { choices: tagChoices, isLoading: tagsLoading } = useTagChoices('exercises/tag_categories');
  const { data: measurementTypes, loading: measurementTypesLoading } = useMeasurementTypes();
  const record = useRecordContext();
  const { openDialog, SuccessDialog } = useSuccessDialog();
  
  // Check if we have existing image and video URLs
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
      title: `Exercise has been successfully ${props.type === 'edit' ? 'Updated' : 'created'}.`,
      description: `Find this in your exercise library. You can add it to your exercise immediately.`,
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
          const { tags, equipments, ...rest } = data;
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
          const { tags, equipments, ...rest } = data;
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
      resource="exercises"
      title="Lorem ipsum dolor sit amet consectetur. Fermentum sodales."
      toolbar={toolbar}
      autoClose={false}
    >
      <Grid item xs={12} md={12}>
        <TextInput source="name" label="Exercise Name" fullWidth validate={required()} placeholder="Please enter an exercise name"/>
      </Grid>
      <Grid item xs={12} md={12}>
        <CharacterCountTextInput source="body" validate={required()} label="Description" fullWidth multiline placeholder="Enter a description..." maxLength={2000}/>
      </Grid>
      <Grid item xs={12} md={12}>
        <FileUploadInput source="image" label="Exercise cover image" validate={imageValidation} placeholder="Please upload a cover image for your exercise ..." fullWidth previewUrl={record?.imageUrls?.small}/>
      </Grid>
      <VideoAssetInput 
        uploadSource="video"
        urlSource="videoUrl"
        uploadLabel="Exercise video"
        urlLabel="Video Url"
        uploadPlaceholder="Please upload a video for your exercise ..."
        urlPlaceholder="Please enter a video url for your exercise ..."
      />
      <Grid item xs={12} md={12}>
        <ReferenceArrayInput 
          source="equipmentIds" 
          reference="equipments" 
          filter={{status: 'published'}} 
          fullWidth>
          <AutocompleteArrayInputWithDynamicPlaceholder source="equipmentIds" optionText="name" label="Add equipment" placeholder="Please add equipment if any to your exercise ..." />
        </ReferenceArrayInput>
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
        <SelectInput
          source={ "measurementType"} 
          fullWidth
          label="MeasurementType"
          validate={required()}
          choices={measurementTypes} 
          isLoading={measurementTypesLoading}
        />
      </Grid>
      <Grid item xs={12} md={12}>
        <CharacterCountTextInput defaultValue={record?.instruction ? record.instruction.join('\n') : ''} parse={value => value ? value.split('\n') : []} format={value => (value || []).join('\n')} source="instruction" validate={required()} label="Add Instructions" fullWidth multiline placeholder="1. Use this method to walk a user through how to complete the exercise..." maxLength={2000}/>
      </Grid>
      <Grid item xs={12} md={12}>
        <Divider>Alternate Exercise</Divider>
      </Grid>
      <Grid item xs={12} md={12}>
        <ArrayInput 
          source="exerciseAlternativesAttributes" 
          label={false} 
          sx={{padding: 0, border: 'none'}}
          defaultValue={record?.exerciseAlternatives?.map((item: any) => {
            const { id, alternativeExerciseId, tags, position, measurementType  } = item;
            return {
              id,
              alternativeExerciseId,
              tagIds: tags?.map((tag: any) => tag.id),
              position,
              measurementType
            }
          }) || []}

        >
          <CustomIterator tagChoices={tagChoices} tagsLoading={tagsLoading} measurementTypes={measurementTypes} measurementTypesLoading={measurementTypesLoading}  />
        </ArrayInput>
      </Grid>
      <SuccessDialog />
    </CommonFormBase>
  )
}

const CustomIterator = ({tagChoices, tagsLoading, measurementTypes, measurementTypesLoading}: {tagChoices: any[], tagsLoading: boolean, measurementTypes: any[], measurementTypesLoading: boolean} ) => {
  const { append, fields, remove } = useArrayInput();
  const { getValues } = useFormContext();
  const record = useRecordContext();
  const [deleteOne] = useDelete();
  // useEffect(() => {
  //   const current = getValues('exerciseAlternativesAttributes');
  //   if ((!current || current.length === 0) && record?.exerciseAlternatives?.length) {
  //     record.exerciseAlternatives.forEach((item: any) => {
  //       const { id, alternativeExerciseId, tags, position  } = item;
  //       append({id, alternativeExerciseId, tagIds: tags.map((it: any) => it.id), position});
  //     });
  //   }
  // }, [append, getValues, record?.exerciseAlternatives]);

  const handleRemove = (index: number) => {
    const list = getValues('exerciseAlternativesAttributes');
    if (list[index].id) {
      deleteOne(`exercises/${record.id}/exercise_alternatives`, { id: list[index].id }).then(() => {
        remove(index)
      })
    } else {
      remove(index)
    }
  }

  return (
    <Grid container spacing={2}>
      {fields.map((item, index) => (
        <Grid container spacing={2} item key={item.id}>
          <Grid item container spacing={2} xs={12} md={12} >
            <Grid item xs={12} md={12}>
              <ExerciseSelector 
                label="Exercise name" 
                placeholder="Please add an exercise name" 
                source={`exerciseAlternativesAttributes[${index}].alternativeExerciseId`}
                validate={required()}
              />
            </Grid>
          </Grid>
          <Grid item xs={12} md={12}>
            <ReferenceArrayInput 
              source={`exerciseAlternativesAttributes[${index}].tagIds`} 
              reference="tags" 
              label="Tags" 
              fullWidth
            >
              <AutocompleteArrayInputWithDynamicPlaceholder 
                source={`exerciseAlternativesAttributes[${index}].tagIds`} 
                label="Tags" 
                choices={tagChoices} 
                isLoading={tagsLoading}
                optionText="name"
                placeholder="Please enter your tags separated by commas ..." 
              />
            </ReferenceArrayInput>
          </Grid>

          {/* <Grid item xs={12} md={12}>
            <SelectInput
              source={`exerciseAlternativesAttributes[${index}].measurementType`} 
              fullWidth
              label="MeasurementType"
              validate={required()}
              choices={measurementTypes} 
              isLoading={measurementTypesLoading}
            />
          </Grid> */}

          <Grid item xs={12} md={12}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Button 
                variant="outlined" 
                className="secondary" 
                color="error" 
                onClick={() => handleRemove(index)}
              >
                Delete
              </Button>
            </Stack>
            
          </Grid>
        </Grid>
      ))}
      <Grid item xs={12} md={12}>
        <Button 
          variant="outlined" 
          className="secondary" 
          onClick={
            () => append({ 
              alternativeExerciseId: 0,
              tagIds: [],
              // measurementType: undefined
            })
          }>Add Alternate Exercise</Button>
      </Grid>
    </Grid>
  );
};