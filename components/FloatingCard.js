export default function FloatingCard({
  color,
  rotation,
  icon,
  label,
  variant = "default",
}) {
  if (variant === "message") {
    return (
      <div
        className={`absolute p-4 bg-[#A4AAEF] shadow-lg rounded-[16px]  ${rotation}`}
      >
        <p className="text-sm font-medium">John Doe – Portal</p>
        <p className="text-xs text-gray-500">
          Hey! Could you please review a document for me? <br></br> MAT-2233 - 2 h ago
        </p>
      </div>
    );
  }

  return (
    <div
      className={`absolute flex items-center gap-2 px-4 py-2 shadow-lg rounded-xl text-white ${color} ${rotation}`}
    >
      {icon}
      <span className="font-semibold">{label}</span>
    </div>
  );
}