import {
  List,
  Datagrid,
  TextField,
  SearchInput,
  TopToolbar,
  FilterButton,
  FunctionField,
  ReferenceManyField,
  SingleFieldList,
  ChipField,
  ArrayField,
} from 'react-admin';
import { useState, useEffect } from 'react';

import { ExerciseCreate } from './create';
import { CustomCreateButton } from '@/components/CustomCreateButton';
import { ActionMenu } from '@/components/ListActionButton';
import { CustomPagination } from '@/components/CustomPagination'; 
import { CustomDateField } from "@/components/CustomDateField";
import LinkTextField from "@/components/LinkTextField";
import { Typography } from '@mui/material';

const filters = [
  <SearchInput key={1} placeholder="Search exercise names, tags, etc..." source="keyword" alwaysOn variant='filled' />,
]

const ListActions = () => {
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  
  const handleOpenCreate = () => {
    setShowCreateDialog(true);
  };
  
  const handleCloseCreate = () => {
    setShowCreateDialog(false);
  };

  // Listen for custom close event
  useEffect(() => {
    const handleCustomClose = () => {
      setShowCreateDialog(false);
    };
    
    document.addEventListener('exerciseCreateClose', handleCustomClose);
    return () => document.removeEventListener('exerciseCreateClose', handleCustomClose);
  }, []);

  return (
    <TopToolbar>
      <CustomCreateButton onClick={handleOpenCreate} />
      <FilterButton />
      {showCreateDialog && <ExerciseCreate onClose={handleCloseCreate} />}
    </TopToolbar>
  );
};

export const ExerciseList = () => {
  return (
    <>
      <Typography variant="h5" sx={{ fontSize: '16px', lineHeight: '24px' }}>
        Exercises are the individual movements that build your workouts, for example an exercise is a squat. For exercises that apply to both sides of the body we recommend creating two different exercises - this will enable you build superset workout flows. If your using full videos for you workouts, use this as the exercise tutorial information.
      </Typography>
      <List filters={filters} actions={<ListActions />} resource='exercises' pagination={<CustomPagination />}>
        <Datagrid bulkActionButtons={false}>
          <LinkTextField source="name" label="Exercise name"/>
          <CustomDateField showDate source="createdAt" label="Created"/>
          <CustomDateField showTimeAgo source="updatedAt" label="Last modified"/>
          <ArrayField source='tags'>
            <SingleFieldList linkType={false}>
              <ChipField source="name" className="show-options" />
            </SingleFieldList>
          </ArrayField>
          <TextField source="status"/>
          <FunctionField
            textAlign="right"
            render={(record) => <ActionMenu record={record} deleteButtonText='Delete' />}
          />
        </Datagrid>
      </List>
    </>
  );
}