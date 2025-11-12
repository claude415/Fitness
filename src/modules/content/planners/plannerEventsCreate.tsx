import { Grid, Button } from "@mui/material"
import { Create, ReferenceInput, useRefresh, useNotify, required, useRecordContext, useDelete, ArrayInput, useArrayInput, TextInput } from "react-admin"
import { AutocompleteInputWithDynamicPlaceholder } from "@/components/AutocompleteWithPlaceholder";
import { useState, useRef, useEffect } from "react";
import { CommonFormBase } from "@/components/CommonFormBase";
import { WorkoutCreate } from "../workouts/create";
import CustomDialog from "@/components/Dialog";
import { toPositionOffset } from "./toPositionOffset";
import { useFieldArray, useFormContext, useController } from "react-hook-form";
import RecurrenceInput from "@/components/RecurrenceInput";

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

// RecurrenceInput wrapper that integrates with React Hook Form
const RecurrenceInputWrapper = ({ source, label, ...props }: { source: string, label?: string }) => {
  const { control } = useFormContext();
  const { field } = useController({
    name: source,
    control,
    defaultValue: '',
  });

  return (
    <RecurrenceInput
      value={field.value}
      onChange={field.onChange}
      label={label}
      {...props}
    />
  );
};

// WorkoutName input wrapper that integrates with React Hook Form  
const WorkoutNameInput = ({ source = 'name', label = 'Workout Name' }: { source?: string, label?: string }) => {
  const { control } = useFormContext();
  const { field } = useController({
    name: source,
    control,
    defaultValue: '',
  });

  // Return hidden input without using TextInput to avoid ref warning
  return (
    <input
      type="hidden"
      name={source}
      value={field.value}
      onChange={field.onChange}
    />
  );
};

// eslint-disable-next-line no-unused-vars
export const WorkoutSelect = (props: { label?: string, source?: string, resource: string, onChange?: (value: any) => void }) => {
  const notify = useNotify();
  const refresh = useRefresh();
  const autocompleteRef = useRef<HTMLInputElement>(null);
  const [showCreateWorkoutDialog, setShowCreateWorkoutDialog] = useState(false);
  const { control, setValue, trigger } = useFormContext();

  const handleOpenWorkoutCreate = () => {
    setShowCreateWorkoutDialog(true);
    // Blur the autocomplete input to close the dropdown
    if (autocompleteRef.current) {
      autocompleteRef.current.blur();
    }
  };
  
  const handleCloseWorkoutCreate = () => {
    setShowCreateWorkoutDialog(false);
  };

  // eslint-disable-next-line no-unused-vars
  const onNewWorkoutSuccess = (data: any, variables: { resource?: string }) => {
    // Close the create dialog
    handleCloseWorkoutCreate();
    
    // Refresh the reference list to include the new workout
    refresh();
    
    // Show success notification
    notify('Workout successfully created', { type: 'success' });
  };

  const filterToQuery = (searchText: string) => ({ keyword: searchText });


  const resourceType = toResourceType(props.resource)
  return (
    <>
      <ReferenceInput 
        source={props.source || 'targetId'}
        reference={props.resource} 
        label={props.label || `${resourceType} Name`} 
        fullWidth 
        filter={{ name: '', status: 'published' }}
      >
        <AutocompleteInputWithDynamicPlaceholder 
          validate={required()}
          ref={autocompleteRef}
          source="id"
          optionText="name"
          onChange={(value, record) => {
            if (record) {
              // Update the form field to trigger React Hook Form's dirty state
              setValue('name', record.name);
              setValue('targetId', value);
              // Trigger form validation to update the form state
              trigger();
              props.onChange && props.onChange(record.name);
            }
          }}
          label={`${resourceType} Name`} 
          placeholder={`Please select a ${resourceType} ...`} 
          onCreate={handleOpenWorkoutCreate}
          createLabel={`Create ${resourceType}`}
          filterToQuery={filterToQuery}
        />
      </ReferenceInput>
      <Create 
        resource={`workouts`}
      >
        {showCreateWorkoutDialog && (
          <WorkoutCreate 
            onClose={handleCloseWorkoutCreate} 
            onSuccess={onNewWorkoutSuccess}
          />
        )}
      </Create>
    </>
    
  )
}

export const CustomIterator = (props: { resourceName: string}) => {
  const { append, fields, remove } = useArrayInput();
  const resourceType = toResourceType(props.resourceName);
  const { trigger, getValues, setValue } = useFormContext();

  const [deleteOne] = useDelete();


  const handleRemove = (index: number) => {
    const list = getValues('alternativeContentAttributes');
    if (list[index].id) {
      deleteOne(`/planner_event_workout_alternatives`, { id: list[index].id }).then(() => {
        remove(index)
      })
    } else {
      remove(index)
    }
  }

  const handleAddAlternate = () => {
    // Simply append without validation to allow multiple additions
    append({
      id: undefined,
      alternativeId: undefined,
      alternativeType: "Content",
      type: "PlannerEventWorkoutAlternative",
    })
  }

  return <>
    <Grid item xs={12} md={12}>
      <Button
        variant="outlined"
        className="secondary"
        onClick={handleAddAlternate}>Add Alternative Workout</Button>
    </Grid>
    {fields.map((item, index) => (
      <Grid item xs={12} md={12} key={item.id}>
        <WorkoutSelect label={`Alternate ${resourceType} ${index}`} source={`alternativeContentAttributes[${index}].alternativeId`} resource={props.resourceName}/>
        <Button 
          variant="outlined"
          className="secondary" 
          color="error" 
          onClick={() => handleRemove(index)}>Delete</Button>
      </Grid>
    ))}
  </>
}

const CreateForm = (props: { handleClose?: () => void, redirectResourceId: number, resource: string, plannerId: number, redirectResource?: string, plannerType: string, startPosition: number, endPosition: number, onSuccess?: () => void }) => {
  const notify = useNotify();
  const refresh = useRefresh();

  const resourceType = toResourceType(props.resource)

  // eslint-disable-next-line no-unused-vars
  const onSuccess = (data: any, variables: { resource?: string }) => {
    notify(`${resourceType} successfully added`, {type: 'success'});
    // If parent provided onSuccess callback, use it (it handles cache clearing and refetching)
    if (props.onSuccess) {
      props.onSuccess();
    } else {
      // Fallback to local refresh if no parent callback
      const { clearExpansionCache } = require("@/utils/recurringEventsOptimized");
      clearExpansionCache();
      refresh();
    }
  };

  const onChange = (name: string) => {
    // This is still needed for the local state, but the form field will handle the form state
  }

  const transform = (data: any) => {
    if (!props.plannerId) return data;
    return {
      ...data,
      plannerId: props.plannerId,
      targetType: resourceType,
      positionOffset: toPositionOffset(props.plannerType),
      startPosition: props.startPosition,
      endPosition: props.endPosition,
      recurring_rule: data.recurringRule || null,
    };
  };

  return (
    <div>
      <Create 
        resource={`planners/${props.plannerId}/planner_events`}
        mutationOptions={{onSuccess}}
        transform={transform}
      >
        <CommonFormBase
          type='create'
          handleClose={props.handleClose}
          resource={`planners/${props.plannerId}/planner_events`}
          description="Lorem ipsum dolor sit amet consectetur. Fermentum sodales."
          saveButtonText="Add Workout"
        >
          {/* Hidden input for workout name - updated by WorkoutSelect */}
          <WorkoutNameInput source="name" />
          
          <Grid item xs={12} md={12}>
            <WorkoutSelect resource={props.resource} onChange={onChange}/>
          </Grid>
          <Grid item xs={12} md={12}>
            <RecurrenceInputWrapper
              source="recurringRule"
              label="Repeat Workout"
            />
          </Grid>
          <Grid item xs={12} md={12}>
            <ArrayInput 
              source="alternativeContentAttributes" 
              label={false} 
              sx={{padding: 0, border: 'none'}}
              defaultValue={[]}
    
            >
              <CustomIterator resourceName={props.resource} />
            </ArrayInput>
          </Grid>
        </CommonFormBase>
      </Create>
    </div>
  )
}

export const PlannerEventCreate = (props: { handleClose: () => void, redirectResourceId: number, resource: string, plannerId: number, redirectResource?: string, plannerType: string, startPosition: number, endPosition: number, onSuccess?: () => void }) => {
  console.log(props.resource, '###')
  return (
    <CustomDialog 
      handleClose={props.handleClose} 
      title={`Add ${props.resource.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}`}
      actions={[]}
    >
      <CreateForm 
        handleClose={props.handleClose} 
        redirectResourceId={props.redirectResourceId} 
        resource={props.resource} 
        plannerId={props.plannerId} 
        redirectResource={props.redirectResource} 
        plannerType={props.plannerType}
        startPosition={props.startPosition}
        endPosition={props.endPosition}
        onSuccess={props.onSuccess}
      />
    </CustomDialog>
  )
}