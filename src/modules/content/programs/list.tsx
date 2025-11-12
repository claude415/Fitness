import {
  List,
  Datagrid,
  TextField,
  SearchInput,
  TopToolbar,
  FilterButton,
  FunctionField,
  SingleFieldList,
  ChipField,
  ArrayField,
} from 'react-admin';
import { useState, useEffect } from 'react';

import { ProgramCreate } from './create';
import { CustomCreateButton } from '@/components/CustomCreateButton';
import { ActionMenu } from '@/components/ListActionButton';
import { CustomPagination } from '@/components/CustomPagination'; 
import { CustomDateField } from "@/components/CustomDateField";
import { Link, Typography } from '@mui/material';
import ProgramOverview from '../planners/programOverview';

const filters = [
  <SearchInput key={1} placeholder="Search program names, tags, etc..." source="keyword" alwaysOn variant='filled' />,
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
    
    document.addEventListener('programCreateClose', handleCustomClose);
    return () => document.removeEventListener('programCreateClose', handleCustomClose);
  }, []);

  return (
    <TopToolbar>
      <CustomCreateButton onClick={handleOpenCreate} />
      <FilterButton />
      {showCreateDialog && <ProgramCreate onClose={handleCloseCreate} />}
    </TopToolbar>
  );
};

export const ProgramList = () => {
  const [showProgramOverviewDialog, setShowProgramOverviewDialog] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<any>(null);

  const handleOpenProgramOverview = (record: any) => {
    setCurrentRecord(record);
    setShowProgramOverviewDialog(true);
  }

  const handleCloseProgramOverview = () => {
    setCurrentRecord(null)
    setShowProgramOverviewDialog(false);
  }
  return (
    <>
      <Typography variant="h5" sx={{ fontSize: '16px', lineHeight: '24px' }}>
        Combining workouts makes a program.
      </Typography>
      <List filters={filters} actions={<ListActions />} resource='programs' pagination={<CustomPagination />}>
    <Datagrid bulkActionButtons={false}>
      {/* <LinkTextField source="name" label="Name"/> */}
      <FunctionField
        textAlign="right"
        render={(record) => <Link sx={{cursor: 'pointer'}} onClick={() => handleOpenProgramOverview(record)}>{record.name}</Link>}
      />
      {/* Program Type, Duration and Unit fields */}
      <FunctionField
        label="Program Type"
        render={(record) => {
          if (!record.plannerType) return '-';
          return record.plannerType.split('_').map((word: string) => 
            word.charAt(0).toUpperCase() + word.slice(1)
          ).join(' ');
        }}
      />
      <TextField source="duration" label="Duration"/>
      <TextField source="durationUnit" label="Unit"/>
      <CustomDateField showDate source="createdAt" label="Created"/>
      {/* <CustomDateField showTimeAgo source="updatedAt" label="Last modified"/> */}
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
    {
      showProgramOverviewDialog && (
        <ProgramOverview 
          handleClose={handleCloseProgramOverview}
          program={currentRecord}
        />
      )
    }
  </List>
    </>
);
}