function PageTitle({ title, description, action }) {
  return (
    <div className="flex justify-between items-center gap-4 mb-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          {title}
        </h1>
        {description && (
          <p className="text-slate-500 mt-1">{description}</p>
        )}
      </div>

      {action}
    </div>
  );
}

export default PageTitle;