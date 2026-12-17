import React, { useState } from 'react';

interface SlideBackdropProps {
  imageSrc?: string;
  imageAlt?: string;
  variant?: 'hero' | 'right-focus' | 'center-radial' | 'vertical' | 'closing';
  radialBackground?: string;
  showGlow?: boolean;
}

export const SlideBackdrop: React.FC<SlideBackdropProps> = ({
  imageSrc,
  imageAlt = '',
  variant = 'hero',
  radialBackground,
  showGlow = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const getScrimStyle = (): React.CSSProperties => {
    switch (variant) {
      case 'hero':
        return {
          background:
            'linear-gradient(90deg, rgba(8,10,15,0.96) 0%, rgba(8,10,15,0.84) 44%, rgba(8,10,15,0.32) 76%, rgba(8,10,15,0.18) 100%), linear-gradient(180deg, rgba(8,10,15,0.55) 0%, rgba(8,10,15,0.0) 25%, rgba(8,10,15,0.0) 70%, rgba(8,10,15,0.88) 100%)',
        };
      case 'right-focus':
        return {
          background:
            'linear-gradient(90deg, rgba(8,10,15,0.97) 0%, rgba(8,10,15,0.88) 48%, rgba(8,10,15,0.35) 82%, rgba(8,10,15,0.25) 100%), linear-gradient(180deg, rgba(8,10,15,0.6) 0%, transparent 20%, transparent 80%, rgba(8,10,15,0.92) 100%)',
        };
      case 'vertical':
        return {
          background:
            'linear-gradient(180deg, rgba(8,10,15,0.88) 0%, rgba(8,10,15,0.68) 45%, rgba(8,10,15,0.92) 100%), linear-gradient(90deg, rgba(8,10,15,0.88) 0%, rgba(8,10,15,0.45) 100%)',
        };
      case 'closing':
        return {
          background:
            'radial-gradient(circle at 50% 45%, rgba(8,10,15,0.42) 0%, rgba(8,10,15,0.88) 75%, rgba(8,10,15,0.96) 100%)',
        };
      default:
        return {
          background:
            'linear-gradient(180deg, rgba(8,10,15,0.92) 0%, rgba(8,10,15,0.72) 50%, rgba(8,10,15,0.94) 100%)',
        };
    }
  };

  return (
    <>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            radialBackground ||
            'radial-gradient(circle at 75% 25%, #101B30 0%, #080A0F 68%)',
        }}
      />

      {imageSrc && !imgFailed && (
        <img
          src={imageSrc}
          alt={imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover pointer-events-none ${
            variant === 'hero'
              ? 'animate-slow-zoom object-center'
              : variant === 'closing'
                ? 'animate-slow-settle object-center'
                : variant === 'right-focus'
                  ? 'object-[right_center] opacity-92'
                  : 'object-center opacity-80'
          }`}
        />
      )}

      {imageSrc && <div className="absolute inset-0 pointer-events-none" style={getScrimStyle()} />}

      {showGlow && (
        <div
          className="absolute -top-[120px] right-[120px] w-[640px] h-[420px] pointer-events-none animate-pulse-glow"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(217,181,109,0.18) 0%, rgba(40,123,255,0.08) 45%, transparent 75%)',
            filter: 'blur(40px)',
          }}
        />
      )}
    </>
  );
};
