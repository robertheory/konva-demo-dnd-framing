import type { KonvaEventObject } from 'konva/lib/Node';
import type { Stage as KonvaStage } from 'konva/lib/Stage';
import { useRef, useState } from 'react';
import { Group, Image as KonvaImage, Layer, Stage } from 'react-konva';
import useImage from 'use-image';

const FRAME_PATH = '/src/assets/frame.png';
const INITIAL_FRAME_POSITION = { x: 100, y: 100 };
const INITIAL_IMAGE_POSITION = { x: 500, y: 200 };

function getFittedImageProps(img: HTMLImageElement, frameWidth: number, frameHeight: number) {
  const scale = Math.min(frameWidth / img.width, frameHeight / img.height);
  const width = img.width * scale;
  const height = img.height * scale;
  const x = (frameWidth - width) / 2;
  const y = (frameHeight - height) / 2;
  return { x, y, width, height };
}

const App = () => {
  const [frameImage] = useImage(FRAME_PATH);
  const [frameSize, setFrameSize] = useState<{ width: number; height: number } | null>(null);
  const [framePos, setFramePos] = useState(INITIAL_FRAME_POSITION);
  const [userImage, setUserImage] = useState<HTMLImageElement | null>(null);
  const [userImagePos, setUserImagePos] = useState(INITIAL_IMAGE_POSITION);
  const [isUserImageInFrame, setIsUserImageInFrame] = useState(false);
  const stageRef = useRef<KonvaStage>(null);

  // Detecta tamanho real da moldura ao carregar
  if (frameImage && !frameSize) {
    setFrameSize({
      width: (frameImage as HTMLImageElement).naturalWidth,
      height: (frameImage as HTMLImageElement).naturalHeight,
    });
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new window.Image();
      img.src = ev.target?.result as string;
      img.onload = () => {
        setUserImage(img);
        setUserImagePos(INITIAL_IMAGE_POSITION);
        setIsUserImageInFrame(false);
      };
    };
    reader.readAsDataURL(file);
  }

  function handleUserImageDragEnd(e: KonvaEventObject<DragEvent>) {
    if (!frameSize || !userImage) return;
    const { width, height } = frameSize;
    const imgX = e.target.x();
    const imgY = e.target.y();
    const centerX = imgX + userImage.width / 2;
    const centerY = imgY + userImage.height / 2;
    const isInsideFrame =
      centerX > framePos.x &&
      centerX < framePos.x + width &&
      centerY > framePos.y &&
      centerY < framePos.y + height;
    if (isInsideFrame) {
      setIsUserImageInFrame(true);
    } else {
      setUserImagePos({ x: imgX, y: imgY });
      setIsUserImageInFrame(false);
    }
  }

  function handleGroupDragEnd(e: KonvaEventObject<DragEvent>) {
    setFramePos({ x: e.target.x(), y: e.target.y() });
  }

  if (!frameImage || !frameSize) {
    return <div style={{ padding: 32 }}>Carregando moldura...</div>;
  }

  const { width: frameWidth, height: frameHeight } = frameSize;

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
                {...getFittedImageProps(userImage, frameWidth, frameHeight)}
                clipFunc={(ctx: CanvasRenderingContext2D) => {
                  ctx.rect(0, 0, frameWidth, frameHeight);
                }}
              />
              <KonvaImage
                image={frameImage}
                width={frameWidth}
                height={frameHeight}
                listening={false}
              />
            </Group>
          ) : (
            <>
              <KonvaImage
                image={frameImage}
                x={framePos.x}
                y={framePos.y}
                width={frameWidth}
                height={frameHeight}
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
