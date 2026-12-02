import { useEffect, useState } from 'react';
import profileImage from '../assets/profile_image.png';

export default function PixelPortrait() {
  const [pixelSource, setPixelSource] = useState(null);
  useEffect(() => {
    let active = true;
    const photo = new Image();
    photo.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 38;
      canvas.height = 66;
      const context = canvas.getContext('2d');
      if (!context) return;
      context.drawImage(photo, 0, 0, canvas.width, canvas.height);
      if (active) setPixelSource(canvas.toDataURL());
    };
    photo.src = profileImage;
    return () => { active = false; };
  }, []);
  return pixelSource ? <image href={pixelSource} x="93" y="149" width="112" height="182" preserveAspectRatio="xMidYMid meet" style={{imageRendering:'pixelated'}}/> : null;
}
