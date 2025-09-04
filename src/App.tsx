import type { KonvaEventObject } from 'konva/lib/Node';
import type { Stage as KonvaStage } from 'konva/lib/Stage';
import { useRef, useState } from 'react';
import { Group, Image as KonvaImage, Layer, Stage } from 'react-konva';
import useImage from 'use-image';

const FRAME_PATH = '/src/assets/frame.webp';
const DOG_PATH = '/src/assets/dog.jpg';

const FRAME_X = 100;
const FRAME_Y = 100;

const DOG_INIT_WIDTH = 300;
const DOG_INIT_HEIGHT = 300;


const App = () => {

  const [dogImage] = useImage(DOG_PATH);
  const [frameImage] = useImage(FRAME_PATH);
  const [frameSize, setFrameSize] = useState<{ width: number; height: number } | null>(null);
  const [framePos, setFramePos] = useState({ x: FRAME_X, y: FRAME_Y });
  const [dogPos, setDogPos] = useState({ x: 500, y: 200 });
  const [isDogInFrame, setIsDogInFrame] = useState(false);
  const [dogOffset, setDogOffset] = useState({ x: 0, y: 0 });
  const stageRef = useRef<KonvaStage>(null);

  if (frameImage && !frameSize) {
    setFrameSize({
      width: (frameImage as HTMLImageElement).naturalWidth,
      height: (frameImage as HTMLImageElement).naturalHeight,
    });
  }

  const handleDogDragEnd = (e: KonvaEventObject<DragEvent>) => {
    if (!frameSize) return;
    const { width: FRAME_WIDTH, height: FRAME_HEIGHT } = frameSize;
    const dogX = e.target.x();
    const dogY = e.target.y();
    const centerX = dogX + DOG_INIT_WIDTH / 2;
    const centerY = dogY + DOG_INIT_HEIGHT / 2;
    if (
      centerX > framePos.x &&
      centerX < framePos.x + FRAME_WIDTH &&
      centerY > framePos.y &&
      centerY < framePos.y + FRAME_HEIGHT
    ) {

      setIsDogInFrame(true);
      setDogOffset({
        x: (dogX + DOG_INIT_WIDTH / 2) - (framePos.x + FRAME_WIDTH / 2),
        y: (dogY + DOG_INIT_HEIGHT / 2) - (framePos.y + FRAME_HEIGHT / 2),
      });
    } else {
      setDogPos({ x: dogX, y: dogY });
      setIsDogInFrame(false);
    }
  };

  const handleGroupDragEnd = (e: KonvaEventObject<DragEvent>) => {
    setFramePos({ x: e.target.x(), y: e.target.y() });
  };

  const handleDogInFrameDragEnd = (e: KonvaEventObject<DragEvent>) => {
    setDogOffset({ x: e.target.x(), y: e.target.y() });
  };

  if (!frameImage || !frameSize) return null;
  const { width: FRAME_WIDTH, height: FRAME_HEIGHT } = frameSize;

  return (
    <Stage width={window.innerWidth} height={window.innerHeight} ref={stageRef}>
      <Layer>
        {isDogInFrame ? (
          <Group
            x={framePos.x}
            y={framePos.y}
            draggable
            onDragEnd={handleGroupDragEnd}
          >
            {/* Cachorro dentro da moldura, também arrastável dentro do grupo */}
            <KonvaImage
              image={dogImage}
              x={dogOffset.x}
              y={dogOffset.y}
              width={FRAME_WIDTH}
              height={FRAME_HEIGHT}
              draggable
              onDragEnd={handleDogInFrameDragEnd}
              clipFunc={(ctx: CanvasRenderingContext2D) => {
                ctx.rect(0, 0, FRAME_WIDTH, FRAME_HEIGHT);
              }}
            />
            {/* Moldura por cima */}
            <KonvaImage
              image={frameImage}
              width={FRAME_WIDTH}
              height={FRAME_HEIGHT}
              listening={false}
            />
          </Group>
        ) : (
          <>
            {/* Moldura arrastável */}
            <KonvaImage
              image={frameImage}
              x={framePos.x}
              y={framePos.y}
              width={FRAME_WIDTH}
              height={FRAME_HEIGHT}
              draggable
              onDragEnd={handleGroupDragEnd}
            />
            {/* Cachorro fora da moldura, arrastável */}
            <KonvaImage
              image={dogImage}
              x={dogPos.x}
              y={dogPos.y}
              width={DOG_INIT_WIDTH}
              height={DOG_INIT_HEIGHT}
              draggable
              onDragEnd={handleDogDragEnd}
              onMouseEnter={() => (document.body.style.cursor = 'grab')}
              onMouseLeave={() => (document.body.style.cursor = 'default')}
            />
          </>
        )}
      </Layer>
    </Stage>
  );
};

export default App;
