import type { KonvaEventObject } from 'konva/lib/Node';
import type { Stage as KonvaStage } from 'konva/lib/Stage';
import { useRef, useState } from 'react';
import { Group, Image as KonvaImage, Layer, Stage } from 'react-konva';
import useImage from 'use-image';

const FRAME_PATH = '/src/assets/frame.webp';

const FRAME_X = 100;
const FRAME_Y = 100;

const App = () => {
  const [frameImage] = useImage(FRAME_PATH);
  const [frameSize, setFrameSize] = useState<{ width: number; height: number } | null>(null);
  const [framePos, setFramePos] = useState({ x: FRAME_X, y: FRAME_Y });
  const [userImage, setUserImage] = useState<HTMLImageElement | null>(null);
  const [userImagePos, setUserImagePos] = useState({ x: 500, y: 200 });
  const [isUserImageInFrame, setIsUserImageInFrame] = useState(false);
  const [userImageOffset, setUserImageOffset] = useState({ x: 0, y: 0 });
  const stageRef = useRef<KonvaStage>(null);

  if (frameImage && !frameSize) {
    setFrameSize({
      width: (frameImage as HTMLImageElement).naturalWidth,
      height: (frameImage as HTMLImageElement).naturalHeight,
    });
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new window.Image();
      img.src = ev.target?.result as string;
      img.onload = () => {
        setUserImage(img);
        setUserImagePos({ x: 500, y: 200 });
        setIsUserImageInFrame(false);
        setUserImageOffset({ x: 0, y: 0 });
      };
    };
    reader.readAsDataURL(file);
  };

  const handleUserImageDragEnd = (e: KonvaEventObject<DragEvent>) => {
    if (!frameSize || !userImage) return;
    const { width: FRAME_WIDTH, height: FRAME_HEIGHT } = frameSize;
    const imgWidth = userImage.width;
    const imgHeight = userImage.height;
    const imgX = e.target.x();
    const imgY = e.target.y();
    const centerX = imgX + imgWidth / 2;
    const centerY = imgY + imgHeight / 2;
    if (
      centerX > framePos.x &&
      centerX < framePos.x + FRAME_WIDTH &&
      centerY > framePos.y &&
      centerY < framePos.y + FRAME_HEIGHT
    ) {
      setIsUserImageInFrame(true);
      setUserImageOffset({
        x: (imgX + imgWidth / 2) - (framePos.x + FRAME_WIDTH / 2),
        y: (imgY + imgHeight / 2) - (framePos.y + FRAME_HEIGHT / 2),
      });
    } else {
      setUserImagePos({ x: imgX, y: imgY });
      setIsUserImageInFrame(false);
    }
  };

  const handleGroupDragEnd = (e: KonvaEventObject<DragEvent>) => {
    setFramePos({ x: e.target.x(), y: e.target.y() });
  };

  const handleUserImageInFrameDragEnd = (e: KonvaEventObject<DragEvent>) => {
    setUserImageOffset({ x: e.target.x(), y: e.target.y() });
  };

  if (!frameImage || !frameSize) return (
    <div style={{ padding: 32 }}>Carregando moldura...</div>
  );
  const { width: FRAME_WIDTH, height: FRAME_HEIGHT } = frameSize;

  return (
    <div>
      <div style={{ margin: '16px 0' }}>
        <input type="file" accept="image/*" onChange={handleFileChange} />
      </div>
      <Stage width={window.innerWidth} height={window.innerHeight} ref={stageRef}>
        <Layer>
          {userImage && isUserImageInFrame ? (
            <Group
              x={framePos.x}
              y={framePos.y}
              draggable
              onDragEnd={handleGroupDragEnd}
            >
              <KonvaImage
                image={userImage}
                x={userImageOffset.x}
                y={userImageOffset.y}
                width={FRAME_WIDTH}
                height={FRAME_HEIGHT}
                draggable
                onDragEnd={handleUserImageInFrameDragEnd}
                clipFunc={(ctx: CanvasRenderingContext2D) => {
                  ctx.rect(0, 0, FRAME_WIDTH, FRAME_HEIGHT);
                }}
              />
              <KonvaImage
                image={frameImage}
                width={FRAME_WIDTH}
                height={FRAME_HEIGHT}
                listening={false}
              />
            </Group>
          ) : (
            <>
              <KonvaImage
                image={frameImage}
                x={framePos.x}
                y={framePos.y}
                width={FRAME_WIDTH}
                height={FRAME_HEIGHT}
                draggable
                onDragEnd={handleGroupDragEnd}
              />
              {userImage && (
                <KonvaImage
                  image={userImage}
                  x={userImagePos.x}
                  y={userImagePos.y}
                  width={userImage.width}
                  height={userImage.height}
                  draggable
                  onDragEnd={handleUserImageDragEnd}
                  onMouseEnter={() => (document.body.style.cursor = 'grab')}
                  onMouseLeave={() => (document.body.style.cursor = 'default')}
                />
              )}
            </>
          )}
        </Layer>
      </Stage>
    </div>
  );
};

export default App;
