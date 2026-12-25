
function StatCard({ title, value, description, icon: Icon }) {
  return (
    <div className="border rounded-xl p-5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-gray-500">{title}</p>
        {Icon && <Icon size={22} className="text-blue-600" />}
      </div>

      <h2 className="text-3xl font-bold">{value}</h2>

      <p className="text-sm text-gray-500">{description}</p>
    </div>
  );
}

export default StatCard;
