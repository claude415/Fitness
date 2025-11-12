import * as React from 'react';
// import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
// import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import { TransitionProps } from '@mui/material/transitions';
import { DialogActions, IconButton } from '@mui/material';
import CustomIcon from './CustomIcon';


const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<any, any>;
  },
  ref: React.Ref<unknown>,
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

type IProps = {
  handleClose: () => void;
  children: React.ReactElement | React.ReactNode;
  title?: React.ReactElement | string;
  actions?: Array<React.ReactElement>;
}

export default function CustomDialog(props: IProps) {
  const { handleClose, children, title, actions } = props
  
  const onClose = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    handleClose();
  };
  
  const onBackdropClose = () => {
    handleClose();
  };
  
  return (
    <Dialog
      open={true}
      TransitionComponent={Transition}
      keepMounted
      fullWidth
      maxWidth="md"
      onClose={onBackdropClose}
    >
      <DialogTitle>{title}</DialogTitle>
      
      <IconButton
        aria-label="close"
        onClick={onClose}
        sx={{
          position: 'absolute',
          right: '24px',
          top: '24px',
        }}
      >
        <CustomIcon filename='X.svg' width='24px' height='24px' />
      </IconButton>
      <DialogContent id="alert-dialog-slide-description">
        {/* <DialogContentText id="alert-dialog-slide-description"> */}
          { children }
        {/* </DialogContentText> */}
          </DialogContent>
        {
          actions && actions.length ? (
            <DialogActions>
              {
                actions?.map((action) => {
                  return action
                })
              }
            </DialogActions>
          ) : null
        }
      
    </Dialog>
  );
}
