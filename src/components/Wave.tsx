import { FC } from 'react';

import { useCanvasContext } from '../hooks/useCanvas';
import useResponsiveSize from '../hooks/useResponsiveSize';
import WaveObj from '../utils/wave';

const Wave: FC = () => {
  const { context } = useCanvasContext();
  const { width } = useResponsiveSize();
  const height = 600;

  let frequency = 0.013;
  let textWave = 0;

  const waves = {
    frontWave: new WaveObj(
      [0.0211, 0.028, 0.015],
      'rgba(199, 163, 101, 0.22)'
    ),
    backWave: new WaveObj(
      [0.0122, 0.018, 0.005],
      'rgba(199, 163, 101, 0.12)'
    ),
  };

  const drawText = () => {
    if (!context) return;

    const yOffset = Math.sin(textWave) * 6; // smooth floating effect

    context.save();
    context.font = '700 72px Poppins, Arial, sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';

    // Gold salt-brand color
    context.fillStyle = 'rgba(199, 163, 101, 0.95)';
    context.shadowColor = 'rgba(199, 163, 101, 0.4)';
    context.shadowBlur = 20;

    context.fillText('NAMAKWALA', width / 2, height / 2 + yOffset);
    context.restore();

    textWave += 0.02;
  };

  const render = () => {
    context?.clearRect(0, 0, width, height);

    Object.values(waves).forEach((wave) => {
      wave.draw(context!, width, height, frequency);
    });

    drawText();

    frequency += 0.013;
    requestAnimationFrame(render);
  };

  if (context) render();

  return null;
};

export default Wave;
