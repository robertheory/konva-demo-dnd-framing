import { useState } from 'react';
import { Group, Layer, Rect, Stage } from 'react-konva';

const MoveShapetoAnotherContainer
  = () => {
    const [redBoxGroup, setRedBoxGroup] = useState('yellow');

    return (
      <>
        <button onClick={() => setRedBoxGroup('yellow')}>
          Move to yellow group
        </button>
        <button onClick={() => setRedBoxGroup('blue')}>
          Move to blue group
        </button>
        <Stage width={window.innerWidth} height={window.innerHeight}>
          <Layer>
            <Group x={50} y={50} draggable>
              <Rect
                width={100}
                height={100}
                fill="yellow"
                stroke="black"
                strokeWidth={4}
              />
              {redBoxGroup === 'yellow' && (
                <Rect x={10} y={10} width={30} height={30} fill="red" />
              )}
            </Group>
            <Group x={200} y={50} draggable>
              <Rect
                width={100}
                height={100}
                fill="blue"
                stroke="black"
                strokeWidth={4}
              />
              {redBoxGroup === 'blue' && (
                <Rect x={10} y={10} width={30} height={30} fill="red" />
              )}
            </Group>
          </Layer>
        </Stage>
      </>
    );
  };

export default MoveShapetoAnotherContainer
  ;
