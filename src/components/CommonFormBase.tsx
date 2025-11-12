import { Grid, Typography } from "@mui/material"
import { SimpleForm, useSaveContext } from "react-admin"
import { CustomCreateToolbar } from "@/components/CustomCreateToolBar"
import { ReactElement, ReactNode } from "react";

interface CommonFormBaseProps {
  type: 'edit' | 'create';
  handleClose?: () => void;
  resource: string;
  children: ReactNode;
  title?: string;
  description?: string;
  saveButtonText?: string;
  autoClose?: boolean;
  toolbar?: ReactElement | false;
}

export const CommonFormBase = (props: CommonFormBaseProps) => {
  const { save } = useSaveContext();

  const onSubmit = async (values: any) => {
    const autoClose = typeof props.autoClose === 'undefined' ? true : props.autoClose;
    if (save) {
      await save(values);
      if (props.handleClose && autoClose) {
        props.handleClose();
      }
    }
  };

  return (
    <SimpleForm 
      toolbar={typeof props.toolbar !== 'undefined' ? props.toolbar : <CustomCreateToolbar type={props.type} resource={props.resource} onCancel={props.handleClose} saveButtonText={props.saveButtonText} />} 
      onSubmit={onSubmit}
    >
      <Grid container spacing={2}>
        {props.title && (
          <Grid item xs={12} md={12}>
            <Typography variant="body2" className="body-small-regular">
              {props.title}
            </Typography>
          </Grid>
        )}
        {props.description && (
          <Grid item xs={12} md={12}>
            <Typography variant="body2" className="body-small-regular">
              {props.description}
            </Typography>
          </Grid>
        )}
        {props.children}
      </Grid>
    </SimpleForm>
  )
}