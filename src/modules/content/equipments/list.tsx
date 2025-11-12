import {
  List,
  Datagrid,
  TextField,
  SearchInput,
  TopToolbar,
  FilterButton,
  FunctionField,
  ImageField,
} from 'react-admin';
import { useState, useEffect } from 'react';

import { EquipmentCreate } from './create';
import { CustomCreateButton } from '@/components/CustomCreateButton';
import { ActionMenu } from '@/components/ListActionButton';
import { CustomPagination } from '@/components/CustomPagination'; 
import { CustomDateField } from "@/components/CustomDateField";
import LinkTextField from "@/components/LinkTextField";
import { Typography } from '@mui/material';

const filters = [
  <SearchInput key={1} placeholder="Search equipment names, tags, etc..." source="keyword" alwaysOn variant='filled' />,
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
    
    document.addEventListener('equipmentCreateClose', handleCustomClose);
    return () => document.removeEventListener('equipmentCreateClose', handleCustomClose);
  }, []);

  return (
    <TopToolbar>
      <CustomCreateButton onClick={handleOpenCreate} />
      <FilterButton />
      {showCreateDialog && <EquipmentCreate onClose={handleCloseCreate} />}
    </TopToolbar>
  );
};

export const EquipmentList = () => (
  <>
    <Typography variant="h5" sx={{ fontSize: '16px', lineHeight: '24px' }}>
      Create equipment here to list in your workouts.
    </Typography>
    <List filters={filters} actions={<ListActions />} resource='equipments' pagination={<CustomPagination />}>
      <Datagrid bulkActionButtons={false}>
        <LinkTextField source="name" label="Name"/>
        <ImageField source="imageUrls.original" label="Preview" />
        <CustomDateField showDate source="createdAt" label="Created"/>
        <CustomDateField showTimeAgo source="updatedAt" label="Last modified"/>
        
        <TextField source="status"/>
        <FunctionField
          textAlign="right"
          render={(record) => <ActionMenu record={record} deleteButtonText='Delete'/>}
        />
      </Datagrid>
    </List>
  </>
  
);