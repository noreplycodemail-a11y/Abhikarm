import { useCallback, useEffect, useRef, useState } from 'react';

function SmartImage({
  src,
  alt,
  className = '',
  positionClass = 'object-center',
  loading,
  decoding,
  backdropClassName = 'opacity-65 brightness-90',
}) {
  const imgRef = useRef(null);
  const [shouldContain, setShouldContain] = useState(false);

  const evaluateFit = useCallback(() => {
    const img = imgRef.current;
    const parent = img?.parentElement;
    if (!img || !parent || !img.naturalWidth || !img.naturalHeight) return;
    const boxWidth = parent.clientWidth;
    const boxHeight = parent.clientHeight;
    if (!boxWidth || !boxHeight) return;

    const natRatio = img.naturalWidth / img.naturalHeight;
    const boxRatio = boxWidth / boxHeight;

    const nextContain = natRatio / boxRatio < 0.8 || boxRatio / natRatio < 0.68;
    setShouldContain((prev) => (prev === nextContain ? prev : nextContain));
  }, []);

  useEffect(() => {
    setShouldContain(false);
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      evaluateFit();
    }

    const parent = img?.parentElement;
    if (!parent || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(evaluateFit);
    observer.observe(parent);
    return () => observer.disconnect();
  }, [src, evaluateFit]);

  return (
    <>
      {shouldContain && (
        <img
          src={src}
          alt=""
          aria-hidden="true"
          loading={loading}
          decoding={decoding}
          className={`pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover blur-2xl ${backdropClassName}`}
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        onLoad={evaluateFit}
        className={`relative block h-full w-full ${
          shouldContain ? 'object-contain object-center' : `object-cover ${positionClass}`
        } ${className}`}
      />
    </>
  );
}

export default SmartImage;
