import { useEffect, useRef } from 'react';
import { Layer, Rect, Stage, Transformer } from 'react-konva';

const Transform = () => {
  const rectRef = useRef();
  const trRef = useRef();

  useEffect(() => {
    trRef.current.nodes([rectRef.current]);
  }, []);

  return (
    <Stage width={window.innerWidth} height={window.innerHeight}>
      <Layer>
        <Rect
          x={50}
          y={50}
          width={100}
          height={100}
          fill="yellow"
          stroke="black"
          draggable
          ref={rectRef}
          onTransformStart={() => console.log('rect transform start')}
          onTransform={() => console.log('rect transforming')}
          onTransformEnd={() => console.log('rect transform end')}
        />
        <Transformer
          ref={trRef}
          onTransformStart={() => console.log('transform start')}
          onTransform={() => console.log('transforming')}
          onTransformEnd={() => console.log('transform end')}
        />
      </Layer>
    </Stage>
  );
};

export default Transform;
