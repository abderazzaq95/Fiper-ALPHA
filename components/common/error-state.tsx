export function ErrorState({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="error-state" role="alert">
      <div className="error-state-title">{title}</div>
      {description && <div className="error-state-desc">{description}</div>}
    </div>
  );
}
