import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { usePublish } from '@/utils/publish';
import { useEditPage } from '@/contexts/EditPageContext';

const StyledEditToolbar = styled('div')({
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'center',
  width: '100%',
  gap: '24px',
  flex: '0.5',
});

export const EditToolbar = () => {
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
      <StyledEditToolbar>
        <Typography variant="body2" className='italic'>
          No record available
        </Typography>
      </StyledEditToolbar>
    );
  }

  return (
    <StyledEditToolbar>
      <Typography variant="body2" className='italic'>
        {record?.status || 'Draft'}
      </Typography>
      {(!!record && !!resource && !isPublished) && <Button
        variant="contained"
        className="primary publish"
        onClick={handlePublish}
        disabled={isPublished}
      >
        {isPublished ? 'Published' : 'Publish'}
      </Button>}
    </StyledEditToolbar>
  );
}; 