function EmptyState({ title, description }) {
  return (
    <div className="text-center py-12 text-slate-500">
      <h3 className="font-semibold text-lg text-slate-700">
        {title}
      </h3>
      <p className="mt-2">{description}</p>
    </div>
  );
}

export default EmptyState;