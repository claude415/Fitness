import {
  List,
  Datagrid,
  TextField,
  SearchInput,
  TopToolbar,
  FilterButton,
  FunctionField,
  ArrayField,
  SingleFieldList,
  ChipField,
} from 'react-admin';
import { useState, useEffect } from 'react';

import { MealPlanCreate } from './create';
import { CustomCreateButton } from '@/components/CustomCreateButton';
import { ActionMenu } from '@/components/ListActionButton';
import { CustomPagination } from '@/components/CustomPagination'; 
import { CustomDateField } from "@/components/CustomDateField";
import LinkTextField from "@/components/LinkTextField";

const filters = [
  <SearchInput key={1} placeholder="Search meal plan names, tags, etc..." source="keyword" alwaysOn variant='filled' />, 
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
    
    document.addEventListener('mealPlanCreateClose', handleCustomClose);
    return () => document.removeEventListener('mealPlanCreateClose', handleCustomClose);
  }, []);

  return (
    <TopToolbar>
      <CustomCreateButton onClick={handleOpenCreate} />
      <FilterButton />
      {showCreateDialog && <MealPlanCreate onClose={handleCloseCreate} />}
    </TopToolbar>
  );
};

export const MealPlanList = () => (
  <List filters={filters} actions={<ListActions />} resource='meal_plans' pagination={<CustomPagination />}>
    <Datagrid bulkActionButtons={false}>
      <LinkTextField source="name" label="Meal Plan name"/>
      <LinkTextField source="codeName" label="Code Name"/>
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
); 