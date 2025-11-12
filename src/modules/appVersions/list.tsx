import {
  List,
  Datagrid,
  TextField,
  FunctionField,
  TopToolbar,
} from 'react-admin';
import { Box } from '@mui/material';
import { useState } from 'react';
import GrayCard from '@/components/GrayCard';
import { ActionMenu } from '@/components/ListActionButton';
import { AdminEditDialog } from './app-version-edit-dialog';
import { CustomPagination } from '@/components/CustomPagination';

const ListActions = () => {
  return (
    <TopToolbar>
      {/* Add any future actions here if needed */}
    </TopToolbar>
  );
};

export const AppVersionList = () => {
  const [editRecord, setEditRecord] = useState<any>(null);
  const [showEditDialog, setShowEditDialog] = useState(false);

  const handleEdit = (record: any) => {
    setEditRecord(record);
    setShowEditDialog(true);
  };

  const handleCloseEdit = () => {
    setShowEditDialog(false);
    setEditRecord(null);
  };

  return (
    <Box> 
      <List 
        resource="app_versions" 
        actions={<ListActions />}
        pagination={<CustomPagination />}
        sx={{ 
          '& .RaList-content': { padding: 0 },
          '& .MuiPaper-root': { boxShadow: 'none' }
        }}
      >
        <Datagrid bulkActionButtons={false}>
          <FunctionField 
            source="iosMinimumVersionNumber" 
            label="iOS Minimal Version" 
            render={(record: any) => record.iosMinimumVersionNumber || 'Not set'}
          />
          <FunctionField 
            source="androidMinimumVersionNumber" 
            label="Android Minimal Version" 
            render={(record: any) => record.androidMinimumVersionNumber || 'Not set'}
          />
          <FunctionField
            textAlign="right"
            render={(record: any) => (
              <ActionMenu 
                record={record} 
                ableToDuplicate={false}
                ableToPublish={false}
                onEdit={handleEdit}
              />
            )}
          />
        </Datagrid>
      </List>
      {showEditDialog && editRecord && (
        <AdminEditDialog 
          record={editRecord} 
          onClose={handleCloseEdit} 
        />
      )}
    </Box>
  );
};