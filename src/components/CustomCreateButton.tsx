import { CreateButton, useResourceContext, useCreatePath } from 'react-admin';
import { capitalize, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

type CustomCreateButtonProps = {
    onClick?: () => void;
    modelName?: string;
    label?: string;
};

export const CustomCreateButton = ({ onClick, modelName, label }: CustomCreateButtonProps) => {
    const resource = useResourceContext();
    
    // Convert resource name from plural to singular, replace underscores with spaces, and capitalize each word
    const defaultModelName = resource?.split('/').pop()?.slice(0, -1) || '';
    const formattedModelName = defaultModelName
        .split('_')
        .map(word => capitalize(word))
        .join(' ');

    // Use the passed modelName if provided, otherwise use the formattedModelName
    const labelModelName = modelName ? capitalize(modelName) : formattedModelName;
    const buttonText = label ? capitalize(label): `Create ${labelModelName}`
    
    // If onClick is provided, use a regular Material-UI Button to avoid navigation conflicts
    if (onClick) {
        return (
            <Button
                variant="contained"
                className="primary"
                startIcon={<AddIcon />}
                onClick={onClick}
                sx={{
                    textTransform: 'none',
                    fontWeight: 500,
                }}
            >
                {buttonText}
            </Button>
        );
    }
    
    // Otherwise, use the standard CreateButton for normal navigation
    return (
        <CreateButton
            label={buttonText}
        />
    );
};