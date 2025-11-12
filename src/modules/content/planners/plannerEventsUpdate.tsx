import { Grid } from "@mui/material"
import { Edit, Create, ReferenceInput, useRefresh, useNotify, useGetList, useUpdate, useRecordContext, ArrayInput, SimpleFormIterator, TextInput} from "react-admin"
import { useEffect, useState, useRef } from "react";
import { CommonFormBase } from "@/components/CommonFormBase";
import CustomDialog from "@/components/Dialog"
import { toPositionOffset } from "./toPositionOffset";
import { CustomIterator, WorkoutSelect } from "./plannerEventsCreate";
import RecurrenceInput from "@/components/RecurrenceInput";
import { useFormContext, useController } from "react-hook-form";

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

// RecurrenceInput wrapper that integrates with React Hook Form for update form
const RecurrenceInputWrapper = ({ source, label, value, onChange, ...props }: { source: string, label?: string, value?: string, onChange?: (value: string) => void }) => {
  const { control } = useFormContext();
  const { field } = useController({
    name: source,
    control,
    defaultValue: value || '',
  });

  // Sync external value changes with form field
  useEffect(() => {
    if (value !== undefined && value !== field.value) {
      field.onChange(value);
    }
  }, [value, field]);

  return (
    <RecurrenceInput
      value={field.value}
      onChange={(newValue) => {
        field.onChange(newValue);
        onChange && onChange(newValue);
      }}
      label={label}
      {...props}
    />
  );
};

// WorkoutName input wrapper for update form
const WorkoutNameInput = ({ source = 'name', label = 'Workout Name', value }: { source?: string, label?: string, value?: string }) => {
  const { control } = useFormContext();
  const { field } = useController({
    name: source,
    control,
    defaultValue: value || '',
  });

  // Sync external value changes with form field
  useEffect(() => {
    if (value !== undefined && value !== field.value) {
      field.onChange(value);
    }
  }, [value, field]);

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

// Enhanced WorkoutSelect for update form that integrates with React Hook Form
const WorkoutSelectUpdate = ({ resource, onChange, source, ...props }: { resource: string, onChange?: (value: any) => void, source?: string }) => {
  const { control, setValue, trigger } = useFormContext();
  
  const handleChange = (name: string) => {
    // Update form fields to trigger React Hook Form's dirty state
    setValue('name', name);
    // Trigger form validation to update the form state
    trigger();
    onChange && onChange(name);
  };

  return (
    <WorkoutSelect 
      resource={resource} 
      onChange={handleChange}
      source={source}
      {...props}
    />
  );
};

interface UpdateFormProps {
  handleClose?: () => void;
  redirectResourceId: number;
  resource: string;
  plannerId: number;
  redirectResource?: string;
  plannerType: string;
  initialData: any;
  onNameChange?: (name: string) => void;
  recurringRule: string;
  onRecurringRuleChange: (rule: string) => void;
}

const UpdateForm = (props: UpdateFormProps) => {
  const record = useRecordContext();
  return (
    <div>
        <CommonFormBase
          type='edit'
          handleClose={props.handleClose}
          resource="planner_events"
          description="Lorem ipsum dolor sit amet consectetur. Fermentum sodales."
          saveButtonText="Save Changes"
        >
          {/* Hidden input for workout name - updated by WorkoutSelect */}
          <WorkoutNameInput source="name" value={record?.target?.name} />
          
          <Grid item xs={12} md={12}>
            <WorkoutSelectUpdate 
              resource={props.resource} 
              onChange={props.onNameChange}
              source="target.id"
            />
          </Grid>
          <Grid item xs={12} md={12}>
            <RecurrenceInputWrapper
              source="recurringRule"
              value={props.recurringRule}
              onChange={props.onRecurringRuleChange}
              label="Repeat Workout"
            />
          </Grid>
          <Grid item xs={12} md={12}>
            <ArrayInput 
              source="alternativeContentAttributes" 
              label={false} 
              sx={{padding: 0, border: 'none'}}
              defaultValue={record?.alternativeContent.map((item: any) => ({
                id: item.id,
                alternativeId: item.alternativeId,
                alternativeType: item.alternativeType,
                type: item.type,
                position: item.position,
                metadata: item.metadata
              }))}
            >
              <CustomIterator resourceName={props.resource} />
            </ArrayInput>
          </Grid>
          
        </CommonFormBase>
    </div>
  )
}

export const PlannerEventUpdate = (props: { handleClose: () => void, redirectResourceId: number, resource: string, plannerId: number, redirectResource?: string, plannerType: string, initialData: any, onSuccess?: () => void }) => {
  const notify = useNotify();
  const refresh = useRefresh();
  const [plannerEventname, setplannerEventname] = useState('');
  const [recurringRule, setRecurringRule] = useState('');

  const resourceType = toResourceType(props.resource)

  // Set initial name and recurring rule from record
  useEffect(() => {
    console.log('PlannerEventUpdate initialData:', {
      id: props.initialData?.id,
      name: props.initialData?.name,
      recurring_rule: props.initialData?.recurring_rule,
      recurringRule: props.initialData?.recurringRule,
      target_name: props.initialData?.target?.name,
      allFields: Object.keys(props.initialData || {})
    });
    if (props.initialData?.target?.name) {
      setplannerEventname(props.initialData.target.name);
    }
    // Check both camelCase and snake_case
    const recurringRule = props.initialData?.recurringRule || props.initialData?.recurring_rule;
    if (recurringRule) {
      console.log('Setting recurring rule:', recurringRule);
      setRecurringRule(recurringRule);
    } else {
      console.log('No recurring rule found in initialData (checked both recurringRule and recurring_rule)');
    }
  }, [props.initialData]);

  const onSuccess = (data: any, variables: { resource?: string }) => {
    notify(`${resourceType} successfully updated`, {type: 'success'});
    console.log('[UPDATE SUCCESS] Calling onSuccess callback, props.onSuccess exists:', !!props.onSuccess);
    // If parent provided onSuccess callback, use it (it handles cache clearing and refetching)
    if (props.onSuccess) {
      console.log('[UPDATE SUCCESS] Calling parent onSuccess callback');
      props.onSuccess();
    } else {
      console.log('[UPDATE SUCCESS] Using fallback refresh');
      // Fallback to local refresh if no parent callback
      const { clearExpansionCache } = require("@/utils/recurringEventsOptimized");
      clearExpansionCache();
      refresh();
    }
    if (props.handleClose) {
      props.handleClose();
    }
  };

  const onChange = (name: string) => {
    setplannerEventname(name)
  }

  const transform = (data: any) => {
    if (!props.plannerId) return data;
    // eslint-disable-next-line no-unused-vars
    const { alternativeContent, ...rest } = data
    return {
      ...rest,
      plannerId: props.plannerId,
      targetType: resourceType,
      positionOffset: toPositionOffset(props.plannerType),
      recurring_rule: data.recurringRule || null,
      // name: plannerEventname,
    };
  };
  return (
    <CustomDialog 
      handleClose={props.handleClose} 
      title={`Edit ${props.resource.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}`}
      actions={[]}
    >
      <Edit 
        resource="planner_events"
        id={props.initialData.id}
        mutationOptions={{onSuccess}}
        transform={transform}
        redirect={false}
        mutationMode="pessimistic"
      >
        <UpdateForm 
          handleClose={props.handleClose} 
          redirectResourceId={props.redirectResourceId} 
          resource={props.resource} 
          plannerId={props.plannerId} 
          redirectResource={props.redirectResource} 
          plannerType={props.plannerType}
          initialData={props.initialData}
          onNameChange={onChange}
          recurringRule={recurringRule}
          onRecurringRuleChange={setRecurringRule}
        />
      </Edit>
    </CustomDialog>
  )
}