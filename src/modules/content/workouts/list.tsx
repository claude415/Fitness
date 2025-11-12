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

import { WorkoutCreate } from './create';
import { CustomCreateButton } from '@/components/CustomCreateButton';
import { ActionMenu } from '@/components/ListActionButton';
import { CustomPagination } from '@/components/CustomPagination'; 
import { CustomDateField } from "@/components/CustomDateField";
import LinkTextField from "@/components/LinkTextField";
import { Typography } from '@mui/material';

const filters = [
  <SearchInput key={1} placeholder="Search workout names, tags, etc..." source="keyword" alwaysOn variant='filled' />,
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
    
    document.addEventListener('workoutCreateClose', handleCustomClose);
    return () => document.removeEventListener('workoutCreateClose', handleCustomClose);
  }, []);

  return (
    <TopToolbar>
      <CustomCreateButton onClick={handleOpenCreate} />
      <FilterButton />
      {showCreateDialog && <WorkoutCreate onClose={handleCloseCreate} />}
    </TopToolbar>
  );
};

export const WorkoutList = () => (
  <>
    <Typography variant="h5" sx={{ fontSize: '16px', lineHeight: '24px' }}>
      Combining exercises makes a workout, or in some situations a full length<br></br> video will be your workout - this is where you can create and update your<br></br> workout information.
    </Typography>
    <List filters={filters} actions={<ListActions />} resource='workouts' pagination={<CustomPagination />}>
      <Datagrid bulkActionButtons={false}>
        <LinkTextField source="name" label="Name"/>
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
          render={(record) => <ActionMenu record={record} ableToDuplicate={true} deleteButtonText='Delete'/>}
        />
      </Datagrid>
    </List>
  </>
  
);