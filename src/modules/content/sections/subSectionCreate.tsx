import { useState } from "react"
import { Create, Edit, useNotify, useRefresh } from "react-admin"
import { CommonForm } from './form'
import CustomDialog from "@/components/Dialog"

// Change this to accept a proper parameter
const CreateForm = ({ handleClose, resourceId, resource, sectionId }: { handleClose?: () => void, resourceId?: number, resource?: string, sectionId: number }) => {
  const notify = useNotify();
  const refresh = useRefresh();

  const onSuccess = (data: any, variables: { resource?: string }) => {
    notify('Section successfully created', {type: 'success'});
    refresh();
  };

  const transform = (data: any) => {
    if (!resourceId) return data;
    return {
      ...data,
      contentId: resourceId,
      parentId: sectionId,
    };
  };

  return (
    <Create 
      resource="workout_sections" 
      mutationOptions={{onSuccess}}
      transform={transform}
    >
      <CommonForm type="create" handleClose={handleClose}/>
    </Create>
  )
}

const EditForm = ({ handleClose, resourceId, resource, sectionId }: { handleClose?: () => void, resourceId?: number, resource?: string, sectionId: number }) => {
  const notify = useNotify();
  const refresh = useRefresh();

  const onSuccess = (data: any, variables: { resource?: string }) => {
    notify('Section successfully updated', {type: 'success'});
    refresh();
  };

  const transform = (data: any) => {
    const {
      name, body, position, category, exerciseIds, sets, rest, time
    } = data;
    return {
      // ...data,
      name, body: body || '', position, category, exerciseIds: exerciseIds || [], sets: sets || '', rest: rest || '', time: time || '', contentId: resourceId,
    };
  };

  return (
    <Edit 
      resource="workout_sections" 
      mutationMode="pessimistic"
      mutationOptions={{onSuccess}}
      transform={transform}
      id={sectionId}
    >
      <CommonForm type="edit" handleClose={handleClose}/>
    </Edit>
  )
}

interface SectionCreateUpdateProps {
  onClose?: () => void;
  resourceId?: number;
  resource?: string;
  sectionId: number;
}

export const SubSectionCreate = ({ onClose, resourceId, resource, sectionId }: SectionCreateUpdateProps) => {
  const handleClose = () => {
    if (onClose) {
      onClose();
    }
  };

  return (
    <CustomDialog 
      handleClose={handleClose} 
      title='Add a Section' 
      actions={[]}
    >
      <CreateForm handleClose={handleClose} resourceId={resourceId} resource={resource} sectionId={sectionId} />
    </CustomDialog>
  );
};

export const SubSectionEdit = ({ onClose, resourceId, resource, sectionId }: SectionCreateUpdateProps) => {
  const handleClose = () => {
    if (onClose) {
      onClose();
    }
  };

  return (
    <CustomDialog 
      handleClose={handleClose} 
      title='Edit a Section' 
      actions={[]}
    >
      <EditForm handleClose={handleClose} resourceId={resourceId} resource={resource} sectionId={sectionId} />
    </CustomDialog>
  );
};