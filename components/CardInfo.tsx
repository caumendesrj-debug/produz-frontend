export default function CardInfo({ label, value }) {
  if (!value) return null;
  return (
    <div className="border rounded p-4 mb-3 bg-white">
      <span className="text-xs text-gray-500">{label}</span>
      <p className="text-base font-medium">{value}</p>
    </div>
  );
}
