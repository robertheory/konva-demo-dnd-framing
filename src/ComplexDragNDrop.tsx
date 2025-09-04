import { Group, Layer, Rect, Stage, Text } from 'react-konva';

const ComplexDragNDrop = () => {
  const handleBlueDragMove = (e) => {
    e.target.y(Math.max(e.target.y(), 50));
  };

  const handleYellowDragMove = (e) => {
    const x = window.innerWidth / 2;
    const y = 70;
    const radius = 50;
    const pos = e.target.absolutePosition();
    const scale = radius / Math.sqrt(Math.pow(pos.x - x, 2) + Math.pow(pos.y - y, 2));

    if (scale < 1) {
      e.target.x(Math.round((pos.x - x) * scale + x));
      e.target.y(Math.round((pos.y - y) * scale + y));
    }
  };

  return (
    <Stage width={window.innerWidth} height={window.innerHeight}>
      <Layer>
        <Group x={30} y={70} draggable onDragMove={handleBlueDragMove}>
          <Rect
            width={150}
            height={72}
            fill="#aaf"
            stroke="black"
            strokeWidth={4}
          />
          <Text
            text="bound below"
            fontSize={26}
            fontFamily="Calibri"
            fill="black"
            padding={10}
            width={150}
            align="center"
          />
        </Group>
        <Group
          x={window.innerWidth / 2}
          y={70}
          draggable
          onDragMove={handleYellowDragMove}
        >
          <Rect
            width={150}
            height={72}
            fill="yellow"
            stroke="black"
            strokeWidth={4}
          />
          <Text
            text="bound in circle"
            fontSize={26}
            fontFamily="Calibri"
            fill="black"
            padding={10}
            width={150}
            align="center"
          />
        </Group>
      </Layer>
    </Stage>
  );
};

export default ComplexDragNDrop;
