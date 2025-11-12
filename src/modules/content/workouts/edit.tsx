import React, { useEffect, useState } from "react";
import { Edit, required, TextInput, ReferenceArrayInput, useNotify, useRefresh, useRecordContext, useResourceContext, RecordContextProvider, useDataProvider } from "react-admin";
import { Alert, CardContent, Grid, Typography } from "@mui/material"
import EditableRecordTable, { EditableField } from "@/components/EditableRecordTable";
import CharacterCountTextInput from "@/components/CharacterCountTextInput";
import { CommonForm } from './form'
import { useEditPage } from "@/contexts/EditPageContext";
import { InfoBox } from "@/components/InfoBox";
import CustomDialog from "@/components/Dialog";
import { CustomCreateButton } from '@/components/CustomCreateButton';
import { SectionCreate } from "../sections/create";
import { SectionSortList } from "../sections/show";
import { themeArgs } from "@/themes/ThemeArgs";

const EditForm = ({ handleClose }: { handleClose?: () => void }) => {
  return (
    <CommonForm type="edit" handleClose={handleClose}/>
  )
}

const EditContent = () => {
  const record = useRecordContext();
  const resource = useResourceContext();
  const { setRecord, setResource } = useEditPage();
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  
  const handleOpenCreate = () => {
    setShowCreateDialog(true);
  };
  
  const handleCloseCreate = () => {
    setShowCreateDialog(false);
  };

  const hasSections = record?.sections && record.sections.length > 0

  // Transform the record to include tag_ids from tags
  const transformedRecord = React.useMemo(() => {
    if (!record) return record;
    
    const transformed = { ...record };
    
    // Convert tags array to tag_ids array if tags exist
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

  const dataProvider = useDataProvider();
  const handleResort = (newIdOrder: Array<number>) => {
    return dataProvider.updateForSpecial(
      'workout_sections/sort',
      {
        data: {
          order: newIdOrder,
        },
      }
    );
  };

  const fields: EditableField[] = [
    {
      source: "name",
      label: "Workout Name",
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
      label: "Workout cover image",
      type: 'image'
    },
    {
      source: "videoUrl",
      label: "Workout Video",
      type: 'video'
    },
    {
      source: "tagIds",
      label: "Tags",
      type: 'array-chips'
    },
    {
      source: "exerciseIds",
      label: "Exercises",
      type: 'array-chips'
    }
  ];

  return (
    <RecordContextProvider value={transformedRecord}>
      <EditableRecordTable 
        fields={fields} 
        resourceName="workouts"
        FormComponent={EditForm}
      />
      <Typography variant="h2" sx={{ textAlign: 'center', fontSize: themeArgs.light.variables.Type.Size["Size-H4"] + 'px', fontWeight: 700, lineHeight: '36px' }}>{record.name}</Typography>
      <CardContent sx={{ background: '#F5F5F5', borderRadius: '8px', padding: '16px', mt: '28px' }}>
        {(!hasSections) ? (
          <>
            <Alert 
              severity={'error'} 
              icon={false} 
              sx={{ fontStyle: 'normal', textAlign: 'center', fontSize: '14px', color: themeArgs.light.variables.System.Error["Error-600-Base"] }}
            >
              Add content to your workout
            </Alert>
            <InfoBox>
              Section can have multiple sections, and each section can have multiple exercises.
            </InfoBox>
            <InfoBox>
              You can drag and drop exercises within a section to reorder your workout flow. <br></br>Dragging across different sections is currently unavailable.
            </InfoBox>
          </>
          
        ) : (
          <div>
            <SectionSortList
              sections={record?.sections}
              onResort={(data: any[])=> {
                return handleResort(data.map((it: any) => it.id))
              }}
            />
          </div>
        )}
        <Grid container justifyContent="center">
          <Grid item>
            <CustomCreateButton onClick={handleOpenCreate} label={`Add ${hasSections ? 'another' : 'a'} section`} />
          </Grid>
        </Grid>
      </CardContent>
      
      {showCreateDialog && (
        <SectionCreate 
          onClose={handleCloseCreate} 
          resourceId={record?.id ? Number(record.id) : undefined}
          resource="workouts"
        />
      )}
    </RecordContextProvider>
  );
}

export const WorkoutEdit = () => {
  const { setIsEditPage } = useEditPage();
  const notify = useNotify();
  const refresh = useRefresh();

  useEffect(() => {
    setIsEditPage(true);
    return () => setIsEditPage(false);
  }, [setIsEditPage]);

  const onSuccess = (data: any, variables: { resource?: string }) => {
    notify('Workout successfully updated', {type: 'success'});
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