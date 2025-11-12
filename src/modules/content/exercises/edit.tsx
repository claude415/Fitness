import React, { useEffect } from "react";
import { Edit, required, TextInput, ReferenceArrayInput, useNotify, useRefresh, useRecordContext, useResourceContext, RecordContextProvider } from "react-admin";
import EditableRecordTable, { EditableField } from "@/components/EditableRecordTable";
import FileUploadInput from '@/components/FileInput';
import CharacterCountTextInput from "@/components/CharacterCountTextInput";
import { CommonForm } from './form'
import { useEditPage } from "@/contexts/EditPageContext";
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

  // Transform the record to include tagIds from tags
  const transformedRecord = React.useMemo(() => {
    if (!record) return record;
    
    const transformed = { ...record };
    
    // Convert tags array to tagIds array if tags exist
    if (record.tags && Array.isArray(record.tags)) {
      transformed.tagIds = record.tags.map((tag: any) => tag.id);
    }
    
    // Convert equipments array to equipmentIds array if equipments exist
    if (record.equipments && Array.isArray(record.equipments)) {
      transformed.equipmentIds = record.equipments.map((equipment: any) => equipment.id);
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

  // Define the fields to display
  const fields: EditableField[] = [
    {
      source: "name",
      label: "Exercise Name",
      // component: <TextInput source="name" />,
      validate: required(),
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
      source: "imageUrls",
      label: "Exercise cover image",
      type: 'image'
    },
    {
      source: "videoUrl",
      label: "Exercise video",
      // component: <>{record.videoUrl}</>,
      type: 'video'
    },
    {
      source: "equipmentIds",
      label: "Equipment",
      type: 'array-chips',
    },
    {
      source: "instruction",
      label: "Exercise Instructions",
      type: 'textarea',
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
        resourceName="exercises"
        FormComponent={EditForm}
      />
    </RecordContextProvider>
  );
}

export const ExerciseEdit = () => {
  const { setIsEditPage } = useEditPage();
  const notify = useNotify();
  const refresh = useRefresh();

  useEffect(() => {
    setIsEditPage(true);
    return () => setIsEditPage(false);
  }, [setIsEditPage]);

  const onSuccess = (data: any, variables: { resource?: string }) => {
    notify('Exercise successfully updated', {type: 'success'});
    if (variables.resource) {
      refresh();
    }
  };

  return (
    <Edit 
      mutationMode="pessimistic" 
      mutationOptions={{onSuccess}}
    >
      <EditContent />
    </Edit>
  );
};