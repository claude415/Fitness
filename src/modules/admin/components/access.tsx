import {
  List,
  Datagrid,
  TextField,
  FunctionField,
  // EmailField,
} from 'react-admin';
import { useState } from 'react';

import { AdminCreate } from '../create';
import { CustomCreateButton } from '@/components/CustomCreateButton';
import { ActionMenu } from '@/components/ListActionButton';
import { CustomPagination } from '@/components/CustomPagination';
import GrayCard from "@/components/GrayCard";
import { CustomDateField } from '@/components/CustomDateField';
import { AdminEditDialog } from './admin-edit-dialog';
import { AdminShowDialog } from './admin-show-dialog';
import CustomIcon from '@/components/CustomIcon';
import { IconButton } from '@mui/material';
import LinkTextField from '@/components/LinkTextField';

const Access = () => {
  const [record, setRecord] = useState<number>()
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showShowDialog, setShowShowDialog] = useState(false);

  const handleOpenEdit = () => {
    setShowEditDialog(true);
  };
  
  const handleCloseEdit = () => {
    setShowEditDialog(false);
  };
  
  const handleOpenCreate = () => {
    setShowCreateDialog(true);
  };
  
  const handleCloseCreate = () => {
    setShowCreateDialog(false);
  };

  const handleOpenShow = () => {
    setShowShowDialog(true);
  };
  
  const handleCloseShow = () => {
    setShowShowDialog(false);
  };

  const handleEdit = (record: any) => {
    setRecord(record);
    handleOpenEdit();
  };

  const handleShow = (record: any) => {
    setRecord(record);
    handleOpenShow();
  };

  return (
    <GrayCard cardProps={{sx: { mt: '21px' }}} title="Admin Access" action={<CustomCreateButton onClick={handleOpenCreate} label="Create New" />}>
      {showCreateDialog && <AdminCreate onClose={handleCloseCreate} />}
      {showEditDialog && <AdminEditDialog record={record} onClose={handleCloseEdit} />}
      {showShowDialog && <AdminShowDialog record={record} onClose={handleCloseShow} onEdit={handleOpenEdit}/>}
      <List resource="admin_users" filters={undefined} actions={false} pagination={<CustomPagination />}>
        <Datagrid bulkActionButtons={false}>
          <FunctionField source="lastName" label="User Name" render={(record) => <LinkTextField source="firstName" label="User Name" customText={`${record.firstName || ''} ${record.lastName || '' }`} onClick={() => handleEdit(record)} />} />
          <TextField source="role" />
          <CustomDateField showDate source="startDate" label="Start Date"/>
          <CustomDateField showDate source="endDate" label="End Date"/>
          <CustomDateField showDate source="createdAt" label="Created On"/>
          {/* <EmailField source="email" /> */}
          <FunctionField
            textAlign="right"
            render={(record) => (
              <>
                <IconButton aria-label="delete" onClick={() => handleShow(record)}>
                  <CustomIcon filename="/id-card-lanyard.svg"></CustomIcon>
                </IconButton>
                <ActionMenu record={record} onEdit={handleEdit} />
              </>
            )}
          />
        </Datagrid>
      </List>
    </GrayCard>
  );
}

export default Access;