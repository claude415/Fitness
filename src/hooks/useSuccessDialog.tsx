import * as React from 'react';
import { Avatar, Button, Dialog } from '@mui/material';
import CustomIcon from '@/components/CustomIcon';
import { styled } from '@mui/material/styles';
import { useThemeArgs, type IThemeArgs } from './useThemeArgs';

type DialogConfig = {
  title?: React.ReactNode;
  icon?: string;
  description?: React.ReactNode;
  onConfirm?: () => void;
  onCancel?: () => void;
};

const StyledSuccessContent = styled('span')(({ themeArgs }: { themeArgs: IThemeArgs }) => ({
  textAlign: 'center',

  '> .icon-wrap': {
    padding: '40px 0',
    '> .MuiAvatar-root': {
      margin: 'auto'
    }
  },
  '> .title': {
    fontSize: '23px',
    lineHeight: '30px',
    marginTop: '20px'
  },
  '> .description': {
    fontSize: '14px',
    lineHeight: '22px',
  },
  '> .btn-area': {
    textAlign: 'right',
    marginTop: '24px',
    paddingTop: '16px',
    borderTop: '1px solid ' + themeArgs.borderLight
  }
}))

export function useSuccessDialog() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [config, setConfig] = React.useState<DialogConfig>({});
  const themeArgs = useThemeArgs();

  const openDialog = (dialogConfig: DialogConfig) => {
    setConfig(dialogConfig);
    setIsOpen(true);
  };

  const closeDialog = () => {
    setIsOpen(false);
    setConfig({});
  };

  const handleConfirm = () => {
    if (config.onConfirm) {
      config.onConfirm();
    }
    closeDialog();
  };

  // const handleCancel = () => {
  //   if (config.onCancel) {
  //     config.onCancel();
  //   }
  //   closeDialog();
  // };

  const SuccessDialog = () => {
    return (
      <Dialog
        open={isOpen}
        maxWidth="sm"
        sx={{ 
          '& .MuiPaper-root': {
            width: '700px',
            padding: '24px'
          }
        }}
      >
        <StyledSuccessContent themeArgs={themeArgs}>
          <div className="icon-wrap">
            <Avatar sx={{ backgroundColor: '#E9F3D4', width: '95px', height: '95px' }}>
              <CustomIcon filename={config.icon || 'UserRoundCheck.svg'} width='60px' height='60px' />
            </Avatar>
          </div>
          <div className="title">{config.title}</div>
          <div className="description">{config.description}</div>
          <div className="btn-area">
            <Button
              variant="contained"
              color="primary"
              className='primary'
              onClick={handleConfirm}
            >
              Okay
            </Button>
          </div>
        </StyledSuccessContent>
      </Dialog>
    )
  }

  return {
    openDialog,
    SuccessDialog, // Render this component where you want the dialog to appear
  };
}