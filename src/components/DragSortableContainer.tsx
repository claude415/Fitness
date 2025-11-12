import React, {useEffect, useState} from 'react';
import {
  DndContext, 
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable
} from '@dnd-kit/sortable';
import { CSS as CSS_DND_KIT } from '@dnd-kit/utilities';
import { SyntheticListenerMap } from '@dnd-kit/core/dist/hooks/utilities';
import { styled } from '@mui/material';

const StyleLoading = styled('div')({
  position: 'absolute',
  left: 0,
  top: 0,
  width: '100%',
  height: '100%',
  background: 'rgba(255,255,255,0.8)',

  '> .text': {
    position: 'absolute',
    left: '50%',
    top: '50%',
    transform: 'translate(-50%, -50%)',
    color: '#666',
    fontSize: '14px',
    fontWeight: 'bold',
  }
});

// eslint-disable-next-line no-unused-vars
export function SortableItem(props: { data: dataItem, renderItem: (item: dataItem, listener?: SyntheticListenerMap ) => React.ReactNode, updating?: boolean, uniqueKey?: string  }) {
  const uniqueKey = props.uniqueKey || 'id'
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({id: props.data[uniqueKey]});
  
  const style = {
    transform: CSS_DND_KIT.Transform.toString(transform),
    transition,
    position: 'relative',
  };
  
  return (
    <div ref={setNodeRef} style={style} {...attributes} >
      {props.renderItem(props.data, listeners)}
      { props.updating && <StyleLoading><div className="text">updating...</div></StyleLoading> }
    </div>
  );
}

type dataItem = {
  id: number | string,
  [prop: number | string | symbol]: any
}

type IProps = { 
  data: Array<dataItem>, 
  // eslint-disable-next-line no-unused-vars
  onChange: (items: Array<dataItem>) => Promise<void>, 
  // eslint-disable-next-line no-unused-vars
  renderItem: (item: dataItem, listener?: SyntheticListenerMap ) => React.ReactNode,
  updating?: boolean,
  uniqueKey?: string
}

// eslint-disable-next-line no-unused-vars
function DragSortableContainer({data, onChange, renderItem, updating, uniqueKey = 'id' }: IProps) {
  const [items, setItems] = useState(data);
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );
  const [activeId, setActiveId] = useState(null);
  useEffect(() => {
    if (data) {
      setItems(data)
    }
  }, [data])

  function handleDragStart(event: any) {
    setActiveId(event.active[uniqueKey]);
  }

  const activeItem = items.find((item) => item[uniqueKey] === activeId);

  return (
    <DndContext 
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
      onDragStart={handleDragStart} 
    >
      <SortableContext 
        items={items}
        disabled={updating}
        strategy={verticalListSortingStrategy}
      >
        {
          items.map(item => (
            <SortableItem key={item[uniqueKey]} data={item} renderItem={renderItem} updating={updating}>
            </SortableItem>
            )
          )
        }
        <DragOverlay>
          {activeItem ? (
            <div style={{opacity: 0.9}}>
              {renderItem(activeItem)}
            </div>
          ): null}
        </DragOverlay>
      </SortableContext>
    </DndContext>
  );
  
  function handleDragEnd(event: any) {
    const {active, over} = event;
    setActiveId(null);
    
    if (active[uniqueKey] !== over[uniqueKey]) {
      const oldIndex = items.findIndex(it => it[uniqueKey] === active[uniqueKey]);
      const newIndex = items.findIndex(it => it[uniqueKey] === over[uniqueKey]);
      
      const newArr = arrayMove(items, oldIndex, newIndex);
      onChange(newArr).catch(() => {
        console.log('error');
      });
    }
  }
}

export default DragSortableContainer;