import { Layer, Rect, Stage, Text } from 'react-konva';

const BlendMode = () => {
  return (
    <Stage width={window.innerWidth} height={window.innerHeight}>
      <Layer>
        <Text
          text="Text Shadow!"
          fontFamily="Calibri"
          fontSize={40}
          x={20}
          y={20}
          fill="green"
          shadowColor="white"
          shadowOffset={{ x: 10, y: 10 }}
        />
        <Rect
          x={50}
          y={50}
          width={100}
          height={100}
          fill="red"
          draggable={true}
          globalCompositeOperation="xor"
        />
      </Layer>
    </Stage>
  );
};

export default BlendMode;
