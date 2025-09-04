import { Image, Layer, Stage } from 'react-konva';
import useImage from 'use-image';

const DragImage = () => {
  const [yodaImage] = useImage('https://konvajs.org/assets/yoda.jpg');

  return (
    <Stage width={window.innerWidth} height={window.innerHeight}>
      <Layer>
        <Image
          x={50}
          y={50}
          image={yodaImage}
          width={106}
          height={118}
          draggable
          onMouseEnter={(e) => {
            document.body.style.cursor = 'pointer';
          }}
          onMouseLeave={(e) => {
            document.body.style.cursor = 'default';
          }}
        />
      </Layer>
    </Stage>
  );
};

export default DragImage;
