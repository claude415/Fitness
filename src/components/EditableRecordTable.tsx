import React, { useState } from "react";
import { 
  useRecordContext, 
  // useUpdate, 
  // useNotify, 
  // useRefresh,
  // useRedirect,
  ImageField,
  UrlField,
  ReferenceManyField,
  SingleFieldList,
  ChipField,
  TextField,
  ReferenceField,
  BooleanField,
  ArrayField,
  FunctionField,
} from "react-admin";
import { Typography, Table, TableBody, TableCell, TableContainer, TableRow, Paper, Button, Box, Chip, capitalize, Alert } from "@mui/material";
import { useParams, useLocation } from 'react-router-dom';
import { CustomDateField } from './CustomDateField';
import CustomDialog from './Dialog';
import LockIcon from "./icons/LockIcon";
import styled from "@emotion/styled";
import { useEditPage } from "@/contexts/EditPageContext";
import { usePublish } from "@/utils/publish";
import CustomVideo from './CustomVideo';
import CustomChip from "./CustomChip";


const StyledToolBar = styled('div')({
  display: 'flex',
  gap: '16px',
  width: '100%',
  marginBottom: '28px',

  '> .left-part': {
    flex: 1,
  },
  '> .right-part': {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
  }
})

export const EditToolbar = ({ handleEdit, resourceName }: { handleEdit: () => void, resourceName: string }) => {
  const { record, resource } = useEditPage();
  const publish = usePublish();

  const handlePublish = async () => {
    if (!record || !resource) return;
    
    try {
      await publish(record, resource);
    } catch (error) {
      console.error('Failed to publish:', error);
    }
  };

  const isPublished = record?.status === 'published';

  if (!record || !resource) {
    return (
      <StyledToolBar>
        <Typography variant="body2" className='italic'>
          No record available
        </Typography>
      </StyledToolBar>
    );
  }

  const isDraft = record?.status === 'draft';

  return (
    <StyledToolBar>
      <div className="left-part">
        <Typography variant="body2" className='italic'>
          <Alert 
            severity={isDraft ? 'error' : 'success'} 
            icon={false} 
            sx={{ fontStyle: 'normal', display: 'inline-block', fontSize: '14px', color: isDraft ? '#DB4437' : '#4B6922' }}
          >
            This {resourceName} is { isDraft ? 'a' : '' } {record?.status}
          </Alert>
        </Typography>
      </div>
      <div className="right-part">
        <Button
          variant="outlined"
          onClick={handleEdit}
          // disabled={isPublished}
        >
          Edit
        </Button>
        <Button
          variant="contained"
          className="primary"
          onClick={handlePublish}
          disabled={isPublished}
        >
          Publish
        </Button>
      </div>
    </StyledToolBar>
  );
}; 

// Define field types
export type FieldType = 
  | 'text' 
  | 'image' 
  | 'video' 
  | 'url' 
  | 'date' 
  | 'reference-many'
  | 'reference'
  | 'boolean'
  | 'array-chips'
  | 'textarea';

// Define a type for our editable fields
export type EditableField = {
  source: string;
  label?: string;
  component?: React.ReactNode;
  validate?: any;
  type?: FieldType;
  reference?: string; // For ReferenceManyField
  target?: string;    // For ReferenceManyField
  referenceSource?: string; // Source field in the referenced entity
  sortable?: boolean;
  readOnly?: boolean; // Fields that shouldn't be editable
};

const formatResourceName = (resourceName: string): string => {
  // Get the last part after '/'
  const lastPart = resourceName.split('/').pop() || '';
  // Remove 's' at the end if it exists
  const singular = lastPart.endsWith('s') ? lastPart.slice(0, -1) : lastPart;
  // Capitalize first letter
  return `${singular.charAt(0).toUpperCase() + singular.slice(1)}`;
};

interface EditableRecordTableProps {
  fields: EditableField[];
  resourceName?: string;
  FormComponent: React.ComponentType<{ handleClose?: () => void, mutationOptions?: () => void }>;
}

// Component to render the appropriate field based on type
const FieldRenderer = ({ field, record }: { field: EditableField, record: any }) => {
  if (!record) return null;
  const fieldValue = record[field.source];

  switch (field.type) {
    case 'image':
      // Handle nested image_urls object
      if (field.source === 'imageUrls' && record.imageUrls) {
        // Use medium size by default, or fall back to original
        const imageUrl = record.imageUrls.medium;
        return (
          <Box className='image-container'>
            <img 
              className="image"
              src={imageUrl} 
              alt="Image" 
            />
          </Box>
        );
      }
      // For direct image URLs
      return <ImageField source={field.source} />;
    
    case 'video':
      if (field.source === 'videoUrl' && record.videoUrl) {
        const videoUrl = record.videoUrl;
        return (
          <CustomVideo src={videoUrl}/>
        );
      }
      // For direct video URLs
      return (
        <CustomVideo src={record[field.source]}/>
      );
    
    case 'url':
      return <UrlField source={field.source} />;
    
    case 'date':
      return <CustomDateField source={field.source} showDate showTime />;
    
    case 'reference-many':
      if (!field.reference || !field.target) {
        return <Typography color="error">Missing reference or target</Typography>;
      }
      return (
        <ReferenceManyField 
          reference={field.reference} 
          target={field.target} 
          source={field.source}
        >
          <SingleFieldList linkType={false}>
            <ChipField source={field.referenceSource || 'name'} />
          </SingleFieldList>
        </ReferenceManyField>
      );

    case 'reference':
      if (!field.reference) {
        return <Typography color="error">Missing reference</Typography>;
      }
      return (
        <ReferenceField 
          reference={field.reference} 
          source={field.source}
        >
          <TextField source="codeName"/>
        </ReferenceField>
      );

    case 'boolean':
      return <BooleanField source={field.source} />

    case 'array-chips':
      // Handle different naming conventions
      let source = field.source;
      if (source.endsWith('Ids')) {
        source = source.replace('Ids', 's');
      } else if (source.endsWith('_ids')) {
        source = source.replace('_ids', 's');
      }
      
      return (
        <ArrayField source={source}>
          <SingleFieldList linkType={false}>
            {/* <ChipField source="name" className="show-options" /> */}
            <FunctionField source="name" render={(record: any) => <CustomChip type={'success'} label={record.name || 'name'} />}></FunctionField>
          </SingleFieldList>
        </ArrayField>
      )
    case 'textarea': 
      return (
        <>
          {
            (fieldValue instanceof Array ? fieldValue : (fieldValue || '').split('\n'))
            .map((it: string, index: number) => <p style={{ lineHeight: '20px', margin: 0 }} key={index}>{it}</p>)
          }
        </>
      )
    
    default:
      return (
        <Typography>
          {record[field.source] || '-'}
        </Typography>
      );
  }
};

const EditableFieldRow = ({ field, record, onEdit }: { 
  field: EditableField, 
  record: any,
  onEdit: () => void
}) => {
  const labelText = field.label || field.source
    // Insert space before capital letters
    .replace(/([A-Z])/g, ' $1')
    // Split by spaces and underscores
    .split(/[\s_]+/)
    // Capitalize each word
    .map(word => capitalize(word))
    .join(' ');
  return (
    <TableRow>
      <TableCell className="table-field-name table-field" component="th" scope="row">
        {labelText}
      </TableCell>
      <TableCell className="table-field-value table-field">
        <Box className="table-field-value-wrapper">
          <Box className={`${field.readOnly ? 'locked-field' : ''}`}>
            {field.readOnly && (<LockIcon />)}
            { field.component || <FieldRenderer field={field} record={record} /> }
            {/* <FieldRenderer field={field} record={record} /> */}
          </Box>
          {/* {!field.readOnly && (
            <Button 
              onClick={onEdit} 
              className="editable-table"
            >
              Edit
            </Button>
          )} */}
        </Box>
      </TableCell>
    </TableRow>
  );
};

const EditableRecordTable: React.FC<EditableRecordTableProps> = ({ fields, resourceName, FormComponent }) => {
  const [isEditing, setIsEditing] = useState(false);
  const record = useRecordContext();
  
  // Get the ID from the URL params
  const params = useParams<{ id: string }>();
  const recordId = params.id || '';
  
  // Get the full resource path from the location
  const location = useLocation();
  const urlParts = location.pathname.split('/').filter(part => part);
  const resourcePath = resourceName || urlParts.slice(0, -1).join('/');

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleClose = () => {
    setIsEditing(false);
  };

  const formattedResourceName = formatResourceName(resourceName || '' );

  const dialogTitle = resourceName ? `Edit ${formattedResourceName}` : 'Edit Record';

  return (
    <>
      <EditToolbar handleEdit={handleEdit} resourceName={formattedResourceName} />
      <TableContainer component={Paper} sx={{ boxShadow: 'none', border: '1px solid #e0e0e0' }}>
        <Table>
          <TableBody>
            {fields.map((field) => (
              <EditableFieldRow 
                key={field.source} 
                field={field} 
                record={record}
                onEdit={handleEdit}
              />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      {isEditing && (
        <CustomDialog
          handleClose={handleClose}
          title={dialogTitle}
        >
          <FormComponent handleClose={handleClose} />
        </CustomDialog>
      )}
    </>
  );
};

export default EditableRecordTable;