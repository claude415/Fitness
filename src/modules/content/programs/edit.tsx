import React, { useEffect, useState } from "react";
import { Edit, required, useNotify, useRefresh, useRecordContext, useResourceContext, RecordContextProvider } from "react-admin";
import EditableRecordTable, { EditableField } from "@/components/EditableRecordTable";
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { CommonForm } from './form'
import { useEditPage } from "@/contexts/EditPageContext";
import { InfoBox } from "@/components/InfoBox";
import CustomDialog from "@/components/Dialog";
import { Box, Button, IconButton, Link, Typography } from "@mui/material";
import { PlannersLayout } from "../planners/show";
import { themeArgs } from "@/themes/ThemeArgs";
import ProgramOverview from "../planners/programOverview";

const EditForm = ({ handleClose }: { handleClose?: () => void }) => {
  return (
    <CommonForm type="edit" handleClose={handleClose}/>
  )
}

const EditContent = () => {
  const record = useRecordContext();
  const resource = useResourceContext();
  const { setRecord, setResource } = useEditPage();
  const [showProgramOverviewDialog, setShowProgramOverviewDialog] = useState(false);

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
      label: "Program Name",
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
      source: "imageUrls.small",
      label: "Program cover image",
      type: 'image'
    },
    // {
    //   source: "videoUrl",
    //   label: "Program Video",
    //   type: 'video'
    // },
    {
      source: "plannerType",
      label: "Program Type",
      type: 'text',
      readOnly: true
    },
    {
      source: "duration",
      label: "Duration",
      type: 'text'
    },
    {
      source: "durationUnit",
      label: "Unit",
      type: 'text'
    },
    {
      source: "tagIds",
      label: "Tags",
      type: 'array-chips'
    }
  ];

  const handleOpenProgramOverview = () => {
    setShowProgramOverviewDialog(true);
  }

  const handleCloseProgramOverview = () => {
    setShowProgramOverviewDialog(false);
  }

  return (
    <RecordContextProvider value={transformedRecord}>
      <EditableRecordTable
        fields={fields} 
        resourceName="programs"
        FormComponent={EditForm}
      />
      <InfoBox>
        <Box>
          <Typography variant="body1">
            If this program needs to be unpublished, please contact us.
          </Typography>
          <Link 
            href="#" 
            underline="hover"
          >
            Contact us
          </Link>
        </Box>
      </InfoBox>
      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mt: '20px', justifyContent: 'center' }}>
        <Typography 
        variant="h2" 
        sx={{ textAlign: 'center', fontSize: themeArgs.light.variables.Type.Size["Size-H4"] + 'px', fontWeight: 700, lineHeight: '36px', }}>
          {record?.name}
        </Typography>
        <IconButton onClick={handleOpenProgramOverview}>
          <CalendarMonthIcon sx={{ width: '24px', height: '24px', color: '#666', cursor: 'pointer' }} />
        </IconButton>
      </Box>
      
      <PlannersLayout />
      {
        showProgramOverviewDialog && (
          <ProgramOverview 
            handleClose={handleCloseProgramOverview}
            program={record}
          />
        )
      }
    </RecordContextProvider>
  );
}

export const ProgramEdit = () => {
  const { setIsEditPage } = useEditPage();
  const notify = useNotify();
  const refresh = useRefresh();


  useEffect(() => {
    setIsEditPage(true);
    return () => setIsEditPage(false);
  }, [setIsEditPage]);

  const onSuccess = (data: any, variables: { resource?: string }) => {
    notify('Program successfully updated', {type: 'success'});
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