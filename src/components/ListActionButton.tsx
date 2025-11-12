import { useRedirect, useResourceContext, useDelete, useNotify, useRefresh } from 'react-admin';
import { IconButton, Popover, List, ListItemButton, ListItemIcon, ListItemText, Box } from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import React,{ useState } from 'react';
import { styled } from '@mui/material/styles';
import { themeArgs } from '@/themes/ThemeArgs';
import { useDuplicate } from '@/utils/duplicate';

const CustomPopover = styled(Popover)(({ theme }) => ({
  '& .MuiPaper-root': {
    borderRadius: theme.shape.borderRadius,
    boxShadow: '0px 4px 25px 0px #00000026',
    width: '184px',
    backgroundColor: theme.palette.background.paper,
  },
  '& .MuiListItemButton-root': {
    '&:hover': {
      backgroundColor: theme.palette.action.hover,
    },
  },
  '& .MuiList-root': {
    padding: '12px',
    '& .MuiListItemButton-root': {
      padding: '0px',
      '& .MuiListItemIcon-root': {
        minWidth: 'unset',
        marginRight: '8px',
      },
      '& .MuiListItemText-root': {
        margin: '2px 0px',
        fontWeight: 400,
        fontSize: '14px',
        lineHeight: '16.94px',
        letterSpacing: '0%',
      }
    }
  },
  '.hori-line': {
    borderBottom: '1px solid #0000001A',
    width: '100%',
    margin: '4px 0px',
  }
}));

interface ActionMenuProps {
  record: any;
  ableToEdit?: boolean;
  deleteButtonText?: string | null;
  ableToPublish?: boolean;
  ableToDuplicate?: boolean;
  horizonDots?: boolean;
  onEdit?: (record: any) => void;
  onDelete?: (record: any) => void;
  onDuplicate?: (record: any) => void;
}

export const ActionMenu = ({ 
  record,
  ableToEdit = true,
  deleteButtonText = null,
  ableToPublish = false,
  ableToDuplicate = false,
  horizonDots = false,
  onEdit,
  onDelete,
  onDuplicate
}: ActionMenuProps) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const redirect = useRedirect();
  const notify = useNotify();
  const refresh = useRefresh();
  const [deleteOne] = useDelete();
  const resource = useResourceContext();
  const duplicate = useDuplicate();
  const allowDelete = deleteButtonText && (record.status == 'draft' || record.status == undefined)

  const handleDelete = () => {
    if (onDelete) {
      onDelete(record);
    } else {
      deleteOne(
        resource,
        { id: record.id, previousData: record },
        {
          onSuccess: () => {
            notify('Record deleted', { type: 'success' });
            refresh();
          },
          onError: (error: any) => notify(`Error: ${error.message}`, { type: 'warning' }),
        }
      );
    }
  };

  const handleEdit = () => {
    if (onEdit) {
      onEdit(record);
    } else {
      redirect('edit', resource, record.id);
    }
  };

  const handleDuplicate = async () => {
    if (onDuplicate) {
      onDuplicate(record);
    } else {
      try {
        await duplicate(record, resource);
        handleClose();
      } catch (error) {
        // Error is already handled in the duplicate function
        handleClose();
      }
    }
    
  };

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <IconButton
        onClick={handleClick}
        size="small"
        aria-controls={open ? `action-menu-${record.id}` : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
      >
        <Box component="img" src={horizonDots ? "/icons/DotsThreeHorizontal.svg" : "/icons/DotsThreeVertical.svg"} sx={{ width: 24, height: 24 }} />
      </IconButton>

      <CustomPopover
        id={`action-menu-${record.id}`}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        sx={{ mt: 1 }}
      >
        <List dense>
          {ableToPublish && (
            <>
              <ListItemButton onClick={() => {/* handle publish */}}>
                <ListItemIcon>
                  <Box component="img" src="/icons/ExternalLink.svg" alt="Publish" sx={{ width: 24, height: 24 }} />
                </ListItemIcon>
                <ListItemText primary="Publish" />
              </ListItemButton>
              {(ableToEdit || ableToDuplicate || allowDelete) && <div className="hori-line"></div>}
            </>
          )}

          {ableToEdit && (
            <>
              <ListItemButton onClick={handleEdit}>
                <ListItemIcon>
                  <Box component="img" src="/icons/PencilSimple.svg" alt="Edit" sx={{ width: 24, height: 24 }} />
                </ListItemIcon>
                <ListItemText primary="Edit" />
              </ListItemButton>
              {(ableToDuplicate || allowDelete) && <div className="hori-line"></div>}
            </>
          )}

          {ableToDuplicate && (
            <>
              <ListItemButton onClick={handleDuplicate}>
                <ListItemIcon>
                  <Box component="img" src="/icons/Copy.svg" alt="Duplicate" sx={{ width: 24, height: 24 }} />
                </ListItemIcon>
                <ListItemText primary="Duplicate" />
              </ListItemButton>
              {allowDelete && <div className="hori-line"></div>}
            </>
          )}

          {allowDelete && (
            <ListItemButton onClick={handleDelete} sx={{ color: themeArgs.light.red.normal }}>
              <ListItemIcon >
                <DeleteOutlineIcon sx={{ width: 24, height: 24, color: themeArgs.light.red.normal }} />
              </ListItemIcon>
              <ListItemText primary={deleteButtonText} />
            </ListItemButton>
          )}
        </List>
      </CustomPopover>
    </>
  );
};
