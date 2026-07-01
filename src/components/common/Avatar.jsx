export default function Avatar({ initials, bg, src, size = 8, className = "" }) {
  const style = { width: `${size * 4}px`, height: `${size * 4}px` };

  if (src) {
    return (
      <div className={`rounded-full overflow-hidden flex-shrink-0 ${className}`} style={style}>
        <img src={src} alt={initials || ""} className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div
      className={`rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 ${className}`}
      style={{ ...style, backgroundColor: bg || "#4a6741", fontSize: `${Math.max(10, size * 3)}px` }}
    >
      {initials || "?"}
    </div>
  );
}
