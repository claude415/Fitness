import React, { useEffect } from "react";
import { Edit, required, TextInput, useNotify, useRefresh, useRecordContext, useResourceContext, RecordContextProvider } from "react-admin";
import EditableRecordTable, { EditableField } from "@/components/EditableRecordTable";
import CharacterCountTextInput from "@/components/CharacterCountTextInput";
import { SelectInputWithDynamicPlaceholder } from '@/components/SelectInputWithPlaceholder';
import { CommonForm } from './form'
import { useEditPage } from "@/contexts/EditPageContext";
import { InfoBox } from "@/components/InfoBox";
import { Box, Link, Typography } from "@mui/material";
import CustomDialog from "@/components/Dialog";

const EditForm = ({ handleClose }: { handleClose?: () => void }) => {
  return (
    <CommonForm type="edit" handleClose={handleClose}/>
  )
}

const EditContent = () => {
  const record = useRecordContext();
  const resource = useResourceContext();
  const { setRecord, setResource } = useEditPage();

  const statusChoices = [
    { id: 'draft', name: 'Draft' },
    { id: 'published', name: 'Published' },
    { id: 'archived', name: 'Archived' },
  ];

  // Transform the record to include tagIds from tags
  const transformedRecord = React.useMemo(() => {
    if (!record) return record;
    
    const transformed = { ...record };
    
    // Convert tags array to tagIds array if tags exist
    if (record.tags && Array.isArray(record.tags)) {
      transformed.tagIds = record.tags.map((tag: any) => tag.id);
    }
    
    return transformed;
  }, [record]);

  useEffect(() => {
    if (transformedRecord) {
      setRecord(transformedRecord);
    }
    if (resource) {
      setResource(resource);
    }
    return () => {
      setRecord(null);
      setResource(null);
    };
  }, [transformedRecord, resource, setRecord, setResource]);

  const fields: EditableField[] = [
    {
      source: "name",
      label: "Meal Plan Name",
      // component: <TextInput source="name" />, 
      validate: required(),
      type: 'text'
    },
    {
      source: "codeName",
      label: "Code Name",
      type: 'text'
    },
    {
      source: "status",
      label: "Status",
      type: 'text'
    },
    {
      source: "body",
      label: "Description",
      // component: <CharacterCountTextInput source="body" multiline maxLength={2000} />, 
      validate: required(),
      type: 'textarea'
    },
    {
      source: "tagIds",
      label: "Tags",
      type: 'array-chips'
    }
  ];

  return (
    <RecordContextProvider value={transformedRecord}>
      <EditableRecordTable 
        fields={fields} 
        resourceName="meal_plans"
        FormComponent={EditForm}
      />
    </RecordContextProvider>
  );
}

export const MealPlanEdit = () => {
  const { setIsEditPage } = useEditPage();
  const notify = useNotify();
  const refresh = useRefresh();

  useEffect(() => {
    setIsEditPage(true);
    return () => setIsEditPage(false);
  }, [setIsEditPage]);

  const onSuccess = (data: any, variables: { resource?: string }) => {
    notify('Meal Plan successfully updated', {type: 'success'});
    if (variables.resource) {
      refresh();
    }
  };

  // Transform the data to convert tagIds back to tag_ids for the backend
  const transform = (data: any) => {
    if (data.tagIds) {
      return {
        ...data,
        tag_ids: data.tagIds,
        tagIds: undefined
      };
    }
    return data;
  };

  return (
    <Edit 
      mutationMode="pessimistic" 
      mutationOptions={{onSuccess}}
      transform={transform}
    >
      <EditContent />
      <InfoBox>
        <Box>
          <Typography variant="body1">
            If this meal plan needs to be unpublished, please contact us.
          </Typography>
          <Link 
            href="#" 
            underline="hover"
          >
            Contact us
          </Link>
        </Box>
      </InfoBox>
    </Edit>
  );
}; 