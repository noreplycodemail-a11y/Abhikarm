function SmartImage({
  src,
  alt,
  className = '',
  positionClass = 'object-center',
  loading,
  decoding,
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      className={`block h-full w-full object-cover ${positionClass} ${className}`}
    />
  );
}

export default SmartImage;
