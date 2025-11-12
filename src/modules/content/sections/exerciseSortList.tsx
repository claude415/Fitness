import { Divider, Stack, styled } from "@mui/material"
import { Link, useDelete, useNotify, useRefresh } from "react-admin"
import { ActionMenu } from '@/components/ListActionButton'
import CustomIcon from "@/components/CustomIcon"
import { SyntheticListenerMap } from "@dnd-kit/core/dist/hooks/utilities"
import DragSortableContainer from "@/components/DragSortableContainer"
import { useDuplicate } from '@/utils/duplicate';
import { ItemEdit } from './itemsCreate'
import { useState } from "react"
import { useMeasurementTypes } from "./measurementTypesSelector"

const StyleExerciseItem = styled('div')({
  display: 'flex',
  borderBottom: '1px solid rgba(0,0,0,0.1)',
  gap: '5px',
  backgroundColor: '#fff',
  padding: '14px 16px',

  '> .col': {
    display: 'flex',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    // lineHeight: '56px',
    flexDirection: 'row',
    alignItems: 'center'
  },

  '> .name-col': {
    flex: 1,
  },
  '> .image-col': {
    width: '80px',

    '> img': {
      width: '60px',
      height: '56px',
      display: 'block',
      objectFit: 'contain', 
      backgroundColor: '#eee'
    }
  },
  '> .info-col': {
    width: '30%',
  },
  '> .time-col': {
    width: '15%',
  },
  '> .action-col': {
    width: '15%'
  }
})

const ExerciseItem = ({ 
    workoutItem, 
    listener,
    onEdit,
    onDuplicate,
    onDelete,
    measurementTypeMap
  }: { 
    workoutItem: any, 
    listener?: SyntheticListenerMap,
    // eslint-disable-next-line no-unused-vars
    onEdit?: (record: any) => void,
    // eslint-disable-next-line no-unused-vars
    onDuplicate?: (record: any) => void,
    // eslint-disable-next-line no-unused-vars
    onDelete?: (record: any) => void,
    measurementTypeMap: any
  }) => {
    const { measurementType } = workoutItem
    if (!measurementType) {
      
    }

  const InfoCol = () => {
    const { measurementType } = workoutItem
    if (!measurementType) return <></>
    
    const ret = measurementTypeMap[measurementType]?.map((it: string) => {
      return `${it}: ${workoutItem[it]}`
    }).join('/')

    return <>{ret}</>
  }
  
  return (
    <StyleExerciseItem>
      <div className="col name-col">
        <Link to="">{workoutItem?.exercise.name}</Link>
      </div>
      <div className="col image-col">
        <img src={workoutItem?.exercise?.imageUrls?.small} alt={workoutItem.exercise.name} />
      </div>
      <div className="col info-col">
        {/* [set/rep/time task info] */}
        <InfoCol/>
      </div>
      <div className="col time-col">
        [Time] Rest
      </div>
      <div className="col action-col">
        <Stack
          direction="row"
          divider={<Divider orientation="vertical" flexItem />}
          spacing={2}
          alignItems={'center'}
        >
          <ActionMenu 
            record={workoutItem} 
            ableToEdit 
            // ableToDuplicate 
            onEdit={onEdit}
            onDuplicate={onDuplicate}
            onDelete={onDelete}
            deleteButtonText="Delete"
          />
          <CustomIcon filename="grip-horizontal.svg" {...listener} width={'24px'} height={'24px'} />
        </Stack>
      </div>
    </StyleExerciseItem>
  )
}

// eslint-disable-next-line no-unused-vars
const ExerciseSortList = ({workoutItems, onResort}: { workoutItems: any[], onResort: (data: any[]) => Promise<void> }) => {
  const { data: measurementTypes } = useMeasurementTypes();
  const [openEditDialog, setOpenEditDialog]= useState(false);
  const [editExerciseId, setEditExerciseId] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const refresh = useRefresh();
  const [deleteOne] = useDelete();
  const duplicate = useDuplicate();
  const notify = useNotify();
  const resource = 'workout_items'

  const measurementTypeMap = measurementTypes.reduce((acc, measurementType) => {
    acc[measurementType.id] = measurementType.measurementTypes;
    return acc;
  }, {});

  const handleDelete = (record: any) => {
    deleteOne(
        resource,
        { id: record.id, previousData: record },
        {
          onSuccess: () => {
            notify('Record deleted', { type: 'success' });
            refresh();
          },
          onError: (error: any) => notify(`Error: ${error.message}`, { type: 'error' }),
        }
      );
  }

  const handleDuplicate = async (record: any) => {
    try {
      // QL TODO:// duplicate api 404
      await duplicate(record, resource);
      refresh()
    } catch (error: any) {
      notify(`Error: ${error.message}`, { type: 'error' })
    }
  }

  const handleEdit = (record: any) => {
    console.log('edit')
    setEditExerciseId(record.id)
    setOpenEditDialog(true)
    
    // refresh()
  }

  const wrapOnResort = (data: any[]) => {
    setIsUpdating(true)
    return onResort(data).finally(() => {
      setIsUpdating(false)
    })
  }

  return (
    <div style={{border: '1px solid rgba(0, 0, 0, 0.1)', borderRadius: '8px', overflow: 'hidden'}}>
      <DragSortableContainer 
        updating={isUpdating}
        data={workoutItems}
        onChange={wrapOnResort} 
        renderItem={(item, listener) => {
          return (
            <ExerciseItem 
              workoutItem={item} 
              listener={listener} 
              onEdit={handleEdit}
              onDelete={handleDelete}
              onDuplicate={handleDuplicate}
              measurementTypeMap={measurementTypeMap}
            />
          )
        }} 
      />
      {openEditDialog && editExerciseId && (
          <ItemEdit
            handleClose={() => setOpenEditDialog(false)} 
            resource="exercises"
            id={editExerciseId}
          />
        )}
    </div>
    
  )
}

export default ExerciseSortList;
