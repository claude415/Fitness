import { Box, Button, Grid, Stack, Tab, Tabs } from "@mui/material"
import { Create, useRefresh, useNotify, Edit, NumberInput, ArrayInput, required, SelectInput, useRecordContext, useDelete, useArrayInput } from "react-admin"
import { CommonFormBase } from "@/components/CommonFormBase";
import CustomDialog from "@/components/Dialog"
import { ExerciseSelector } from './exerciseAutoComplete'
import { useEffect, useState } from "react";
import { useFormContext, useFieldArray, useWatch } from "react-hook-form";
import { useMeasurementTypes } from './measurementTypesSelector'

function toResourceType(resource: string): string {
  return resource
    .split('_')
    .map(word => {
      // Remove trailing 's' if present and word is longer than 1 character
      let singular = word.length > 1 && word.endsWith('s') ? word.slice(0, -1) : word;
      // Capitalize first letter
      return singular.charAt(0).toUpperCase() + singular.slice(1);
    })
    .join(' ');
}

const SingleExercise = ({ resource, measurementTypeSource = 'measurementType', exerciseSource, repsSource, timeSource, distanceSource, caloriesSource, weightSource }: { resource: string, exerciseSource: string, measurementTypeSource?: string, repsSource?: string, timeSource?: string, distanceSource?: string, caloriesSource?: string, weightSource?: string}) => { 
  const [validFields, setValidFields] = useState<{[prop: string]: boolean}>({}); // {reps: true}
  const { control } = useFormContext();
  const { data: measurementTypes, loading: measurementTypesLoading } = useMeasurementTypes();
  const newMeasurement = useWatch({ control, name: measurementTypeSource });
  useEffect(() => {
    const _validFields: {[prop: string]: boolean}  = {};
    const currentMeasurementType = measurementTypes.find((it: any) => it.id === newMeasurement);
    (currentMeasurementType?.measurementTypes || []).forEach((it: string) => {
      _validFields[it] = true
    });
    // TODO:// reset useless fields value
    setValidFields(_validFields)
  }, [measurementTypes, newMeasurement]);
  
  return (
    <>
      <Grid item xs={12} md={12}>
        <ExerciseSelector 
          label="Exercise name" 
          placeholder="Please add an exercise name" 
          source={exerciseSource} 
          resource={resource} 
          validate={required()}
        />
      </Grid>
      <Grid item xs={12} md={12}>
        <SelectInput
          source={measurementTypeSource || "measurementType"} 
          fullWidth
          label="MeasurementType"
          validate={required()}
          choices={measurementTypes} 
          isLoading={measurementTypesLoading}
        />
      </Grid>
      {
        validFields.reps && (
          <Grid item xs={12} md={6}>
            <NumberInput 
              source={repsSource || "reps"} 
              fullWidth 
              placeholder="Please add reps ..."
              label="Reps"
              // validate={required()}
            />
          </Grid>
        )
      }

      {
        validFields.time && (
          <Grid item xs={12} md={6}>
            <NumberInput 
              source={timeSource || "time"} 
              fullWidth 
              placeholder="Please add time ..."
              label="Time"
              // validate={required()}
            />
          </Grid>
        )
      }

      {
        validFields.distance && (
          <Grid item xs={12} md={6}>
            <NumberInput 
              source={distanceSource || "distance"}
              fullWidth 
              placeholder="Please add distance ..."
              label="Distance"
              // validate={required()}
            />
          </Grid>
        )
      }

      {
        validFields.calories && (
          <Grid item xs={12} md={6}>
            <NumberInput 
              source={caloriesSource || "calories" }
              fullWidth 
              placeholder="Please add calories ..."
              label="Calories"
              // validate={required()}
            />
          </Grid>
        )
      }
      
      {
        validFields.weight && (
          <Grid item xs={12} md={6}>
            <NumberInput 
              source={weightSource || "weight"}
              fullWidth 
              placeholder="Please add weight ..."
              label="Weight"
              // validate={required()}
            />
          </Grid>
        )
      }
    </>
  )
};

const CustomIterator = () => {
  // const { fields, append, remove } = useFieldArray({ name: 'workoutItemAlternativesAttributes' });
  const { append, fields, remove } = useArrayInput();
  const { getValues, setValue } = useFormContext();
  const record = useRecordContext();
  const [deleteOne] = useDelete();

  // useEffect(() => {
  //   const current = getValues('workoutItemAlternativesAttributes');
  //   if ((!current || current.length === 0) && record?.workoutItemAlternatives?.length) {
  //     record.workoutItemAlternatives.forEach((item: any) => {
  //       const { 
  //         id, 
  //         resourceId, 
  //         resourceType, 
  //         measurementType,
  //         reps,
  //         time,
  //         distance,
  //         weight,
  //         calories,   
  //       } = item;
  //       append({
  //         id, 
  //         resourceId, 
  //         resourceType, 
  //         measurementType,
  //         reps,
  //         time,
  //         distance,
  //         weight,
  //         calories, 
  //       });
  //     });
  //   }
  // }, [append, getValues, record?.alternativeContent]);

  const handleApplyPrimaryMeasurement = (index: number) => {
    const appliedKeys = [
      'measurementType',
      'reps',
      'time',
      'distance',
      'calories',
      'weight'
    ]

    appliedKeys.forEach(key => {
      setValue(`workoutItemAlternativesAttributes[${index}].${key}`, getValues(`${key}`))
    })
  };

  const handleRemove = (index: number) => {
    const list = getValues('workoutItemAlternativesAttributes');
    if (list[index].id) {
      deleteOne(`workout_items/${record.id}/workout_item_alternatives`, { id: list[index].id }).then(() => {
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
            <SingleExercise 
              exerciseSource={`workoutItemAlternativesAttributes[${index}].resourceId`}
              measurementTypeSource={`workoutItemAlternativesAttributes[${index}].measurementType`}
              repsSource={`workoutItemAlternativesAttributes[${index}].reps`}
              timeSource={`workoutItemAlternativesAttributes[${index}].time`}
              distanceSource={`workoutItemAlternativesAttributes[${index}].distance`}
              caloriesSource={`workoutItemAlternativesAttributes[${index}].calories`}
              weightSource={`workoutItemAlternativesAttributes[${index}].weight`}
              resource="exercises"
            />
          </Grid>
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
              <Button 
                variant="outlined" 
                className="secondary" 
                color="error"
                onClick={() => handleApplyPrimaryMeasurement(index)}
              >
                Apply primary exercise measurements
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
              resourceId: undefined, 
              resourceType: 'Exercise', 
              measurementType: undefined,
              reps: undefined,
              time: undefined,
              distance: undefined,
              weight: undefined,
              calories: undefined,
            })
          }>Add Alternate Exercise</Button>
      </Grid>
    </Grid>
  );
};

const FormTabPanel = (props: { type: 'edit' | 'create' }) => { 
  const [exerciseType, setExerciseType] = useState<'primary' | 'alternate'>('primary');
  const { trigger, getValues, setValue } = useFormContext();
  const record = useRecordContext();

  const handleTabChange = (e: any, newValue: any) => {
    const allFields = Object.keys(getValues());
  
    // auto trigger the form validate
    allFields.forEach(field => {
      const value = getValues(field);
      if (Array.isArray(value)) {
        value.forEach((item, index) => {
          Object.keys(item).forEach(innerField => {
            const fieldPath = `${field}.${index}.${innerField}`;
            const innerValue = getValues(fieldPath);
            setValue(fieldPath, innerValue, {
              shouldTouch: true,
              shouldValidate: true,
            });
          })
        })
      } else {
        setValue(field, value, {
          shouldTouch: true,
          shouldValidate: true,
        });
      }
      
    });

    trigger().then(valid => {
      if (valid) {
        setExerciseType(newValue)
      }
    }) 
      
  }

  return (
    <Grid item xs={12} md={12}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={exerciseType} onChange={handleTabChange} aria-label="basic tabs example">
          <Tab label="Primary Exercise" value="primary" id="simple-tab-primary" aria-controls="simple-tabpanel-primary"/>
          <Tab label="Alternate Exercises" value="alternate" id="simple-tab-alternate" aria-controls="simple-tabpanel-alternate" />
        </Tabs>
      </Box>
      <div
        role="tabpanel"
        hidden={exerciseType !== 'primary'}
        id={`simple-tabpanel-primary`}
        aria-labelledby={`simple-tab-primary`}
      >
        <Grid container spacing={2}>
          <SingleExercise exerciseSource={ props.type !== 'edit' ? "resourceId": 'exercise.id' } resource="exercises"/>
        </Grid>
      </div>

      <div
        role="tabpanel"
        hidden={exerciseType !== 'alternate'}
        id={`simple-tabpanel-alternate`}
        aria-labelledby={`simple-tab-alternate`}
      >
        <Grid container spacing={2}>
          <Grid item xs={12} md={12}>
            <ArrayInput 
              source="workoutItemAlternativesAttributes" 
              label={false}
              defaultValue={record?.workoutItemAlternatives?.map((item: any) => {
                const { id, resourceId, resourceType, measurementType, reps, time, distance, weight, calories } = item;
                return {
                  id,
                  resourceId,
                  resourceType,
                  measurementType,
                  reps,
                  time,
                  distance,
                  weight,
                  calories
                }
              }) || []
            }
            >
              <CustomIterator/>
            </ArrayInput>
          </Grid>
        </Grid>
      </div>
    </Grid>
  )

};


const CommonForm = (props: { handleClose?: () => void, resource: string, type: 'edit' | 'create' }) => {
  return (
    <>
      <CommonFormBase
        type={props.type}
        handleClose={props.handleClose}
        resource="workout_items"
        description="Lorem ipsum dolor sit amet consectetur. Fermentum sodales."
        saveButtonText={props.type === 'edit' ? 'Save Changes': "Add Exercise"}
      >
        <FormTabPanel type={props.type}/>
      </CommonFormBase>
    </>
  )
}

export const ItemCreate = (props: { handleClose: () => void, redirectResourceId: number, resource: string, sectionId: number, redirectResource?: string }) => {
  const notify = useNotify();
  const refresh = useRefresh();

  const resourceType = toResourceType(props.resource)

  const onSuccess = () => {
    notify(`${resourceType} successfully added`, {type: 'success'});
    refresh();
  };

  const transform = (data: any) => {
    if (!props.sectionId) return data;
    return {
      ...data,
      workoutItemAlternativesAttributes: data.workoutItemAlternativesAttributes?.map((it: any, index: number) => ({...it, position: index})),
      sectionId: props.sectionId,
      resourceType: resourceType,
    };
  };

  return (
    <CustomDialog 
      handleClose={props.handleClose} 
      title={`Add ${toResourceType(props.resource)}`}
      actions={[]}
    >
      <Create 
        resource="workout_items" 
        mutationOptions={{onSuccess}}
        transform={transform}
      >
        <CommonForm 
          type="create"
          handleClose={props.handleClose}
          resource={props.resource} 
        /> 
      </Create>
    </CustomDialog>
  )
}

export const ItemEdit = (props: { handleClose: () => void, resource: string, id: number }) => {
  const notify = useNotify();
  const refresh = useRefresh();

  const resourceType = toResourceType(props.resource)
  const onSuccess = () => {
    notify(`${resourceType} successfully updated`, {type: 'success'});
    refresh();
  };

  const transform = (data: any) => {
    const { id, exercise: { id: resourceId }, sectionId, position, measurementType, reps, time, distance, calories, weight, workoutItemAlternativesAttributes  } = data
    return {
      id,
      resourceId,
      sectionId,
      position,
      reps,
      time,
      resourceType: resourceType,
      measurementType,
      distance, 
      calories, 
      weight,
      workoutItemAlternativesAttributes
    };
  };

  return (
    <CustomDialog 
      handleClose={props.handleClose} 
      title={`Edit ${toResourceType(props.resource)}`}
      actions={[]}
    >
      <Edit 
        resource="workout_items" 
        mutationMode="pessimistic"
        mutationOptions={{ onSuccess }}
        id={props.id}
        transform={transform}
      >
        <CommonForm 
          type="edit"
          handleClose={props.handleClose}
          resource={props.resource} 
        />
      </Edit>
    </CustomDialog>
  )
}
