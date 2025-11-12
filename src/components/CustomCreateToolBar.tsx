import { Button, capitalize } from "@mui/material"
import { SaveButton, Toolbar, useRedirect } from "react-admin"
import pluralize from 'pluralize'

interface CustomToolbarProps {
  type: 'edit' | 'create';
  resource: string;
  onCancel?: () => void; // Add an optional onCancel prop
  saveButtonText?: string;
}

// Custom toolbar component with Cancel and Create/Save buttons
export const CustomCreateToolbar = ({ type, resource, onCancel, saveButtonText }: CustomToolbarProps) => {
  const redirect = useRedirect();
  
  const handleCancel = () => {
    // If onCancel is provided (when used in a dialog), call it
    if (onCancel) {
      onCancel();
      return;
    }
    
    // Otherwise, redirect to the list view (default behavior)
    redirect('list', resource);
  };

  const showSaveButtonText = saveButtonText ? saveButtonText : type === 'create' ? `Create ${pluralize.singular(resource).split('_').map(word => capitalize(word)).join(' ')}` : 'Save'
  
  return (
    <Toolbar className="dialog-tool-bar">
      <Button 
        variant="outlined" 
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          handleCancel();
        }}
        type="button"
        className="secondary"
        sx={{
          padding: '8px 14px',
        }}
      >
        Cancel
      </Button>
      
      <SaveButton 
        label={showSaveButtonText} 
        icon={<></>} // Empty fragment to remove the icon
        className="primary"
        sx={{ 
          padding: '8px 14px',
        }}
      />
    </Toolbar>
  );
};