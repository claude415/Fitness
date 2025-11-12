import { useState } from "react";
import { Box, Paper, Typography, Button, Stack } from "@mui/material";
import { useRecordContext, useNotify, useRefresh, DeleteWithConfirmButton, useUpdate, useDataProvider } from "react-admin";
import { SubSectionCreate, SubSectionEdit } from "./subSectionCreate";
import { SyntheticListenerMap } from "@dnd-kit/core/dist/hooks/utilities"
import { ItemCreate } from "./itemsCreate";
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import TrashBinIcon from "@/components/icons/TrashBinIcon";
import { themeArgs } from "@/themes/ThemeArgs";
import ExerciseSortList from './exerciseSortList'
import DragSortableContainer from "@/components/DragSortableContainer";
import CustomIcon from "@/components/CustomIcon";
export function SectionsLayout({
  section,
  hasSectionsOrExercises,
  listener,
}: {
  section: any;
  hasSectionsOrExercises: boolean;
  listener?: SyntheticListenerMap
}) {
  const [showCreateSubSectionDialog, setShowCreateSubSectionDialog] = useState(false);
  const [showUpdateSubSectionDialog, setShowUpdateSubSectionDialog] = useState(false);
  const [showCreateExerciseDialog, setShowCreateExerciseDialog] = useState(false);
  const record = useRecordContext();
  const notify = useNotify();
  const refresh = useRefresh();
  const dataProvider = useDataProvider();
  const handleResort = (newIdOrder: Array<number>, type: 'section'|'exercise') => {
    return dataProvider.updateForSpecial(
        type === 'section' ? `workout_sections/sort` : `workout_items/sort`, 
        {
          id: section.id,
          data: {
            order: newIdOrder,
          },
        }
      );
  };
  
  const handleOpenSubSectionCreate = () => {
    setShowCreateSubSectionDialog(true);
  };
  
  const handleCloseSubSectionCreate = () => {
    setShowCreateSubSectionDialog(false);
  };

  const handleOpenSubSectionUpdate = () => {
    setShowUpdateSubSectionDialog(true);
  };
  
  const handleCloseSubSectionUpdate = () => {
    setShowUpdateSubSectionDialog(false);
  };

  const handleOpenExerciseCreate = () => {
    setShowCreateExerciseDialog(true);
  };
  
  const handleCloseExerciseCreate = () => {
    setShowCreateExerciseDialog(false);
  };

  const handleDeleteSuccess = () => {
    notify('Deleted successfully', { type: 'success' });
    refresh(); // Just refresh the data, no redirect
  };

  return (
    <Paper
      className="box-component"
      elevation={0}
      sx={{
        borderRadius: 2,
        backgroundColor: '#ffffff !important',
        p: 3,
        // minHeight: 300,
        display: 'flex',
        flexDirection: 'column',
        mb: '20px !important',
        mt: '0px !important',
        border: '1px solid #f5f5f5',
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={4}>
        <Typography fontWeight={700} fontSize={themeArgs.light.variables.Type.Size["Size-Body-Large"] + 'px'} sx={{mb: '20px'}}>{section.name || "Section name"}</Typography>
        {/* <button {...listener}>drag</button> */}
        <CustomIcon filename="grip-horizontal.svg" {...listener} width={'24px'} height={'24px'} />
      </Stack>
      {!hasSectionsOrExercises && (
        <Box flex={1} display="flex" alignItems="center" justifyContent="center">
          <Typography color="text.primary" fontSize={themeArgs.light.variables.Type.Size["Size-Body"] + 'px'}>
            Add an exercise or section to continue.
          </Typography>
        </Box>
      )}
      <div>
        <SectionSortList
          sections={section.subSections}
          onResort={(data: any[]) => {
            return handleResort(data.map((it: any) => it.id), 'section')
          }}
        />
        <ExerciseSortList 
          workoutItems={section.workoutItems} 
          onResort={(data: any) => {
            return handleResort(data.map((it: any) => it.id), 'exercise')
          }}
        />
      </div>
      <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: '24px' }}>
        <Button variant="contained" className="secondary" onClick={handleOpenSubSectionCreate} startIcon={<AddIcon/>}>Add a Section Within</Button>
        <Button variant="contained" className="secondary" onClick={handleOpenSubSectionUpdate} startIcon={<EditIcon/>}>Edit Section</Button>
        <Button variant="contained" className="secondary" onClick={handleOpenExerciseCreate} startIcon={<AddIcon/>}>Add an Exercise</Button>
        <DeleteWithConfirmButton
          record={section}
          resource="workout_sections"
          icon={<TrashBinIcon fontSize={24} />}
          className="delete-button"
          confirmTitle="Are you sure you want to delete this section?"
          confirmContent="This action cannot be undone."
          mutationOptions={{onSuccess: handleDeleteSuccess}}
          label=""
        />
      </Stack>
      {showCreateSubSectionDialog && (
        <SubSectionCreate 
          onClose={handleCloseSubSectionCreate} 
          resourceId={record?.id ? Number(record.id) : undefined}
          resource="workouts"
          sectionId={section.id}
        />
      )}
      {
        showUpdateSubSectionDialog && (
        <SubSectionEdit 
          onClose={handleCloseSubSectionUpdate} 
          resourceId={record?.id ? Number(record.id) : undefined}
          resource="workouts"
          sectionId={section.id}
        />
      )
      }
      {showCreateExerciseDialog && (
        <ItemCreate 
          handleClose={handleCloseExerciseCreate} 
          redirectResourceId={Number(record.id)}
          redirectResource="workouts"
          sectionId={section.id}
          resource="exercises"
        />
      )}
      {/* Render sections/exercises here if present */}
    </Paper>
  );
}

export const SectionSortList = ({sections, onResort}: { sections: any[], onResort: (data: any[]) => Promise<void> }, ) => {
    const [isUpdating, setIsUpdating] = useState(false)
    const wrapOnResort = (data: any[]) => {
    setIsUpdating(true)
    return onResort(data).finally(() => {
      setIsUpdating(false)
    })
  }
  return (
    <DragSortableContainer 
      data={sections} 
      updating={isUpdating}
      onChange={wrapOnResort} 
      renderItem={(section, listener) => {
        const hasSectionsOrExercises = section.subSections?.length > 0 || section.workoutItems?.length > 0
        return (
          <SectionsLayout section={section} hasSectionsOrExercises={hasSectionsOrExercises} listener={listener} />
        )
      }} 
    />
  )
}