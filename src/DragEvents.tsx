import { useState } from 'react';
import { Layer, Stage, Text } from 'react-konva';

const DragEvents = () => {
  const [status, setStatus] = useState('');

  return (
    <Stage width={window.innerWidth} height={window.innerHeight}>
      <Layer>
        <Text
          x={40}
          y={40}
          text="Draggable Text"
          fontSize={20}
          draggable
          width={200}
          onDragStart={() => setStatus('drag started')}
          onDragEnd={() => setStatus('drag ended')}
          onDragMove={() => setStatus('dragging')}
        />
        <Text
          x={40}
          y={100}
          text={status}
          fontSize={16}
          width={200}
        />
      </Layer>
    </Stage>
  );
};

export default DragEvents;
