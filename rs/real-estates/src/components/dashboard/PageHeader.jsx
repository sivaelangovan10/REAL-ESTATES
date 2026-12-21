export default function PageHeader({ title, text, action }) {
  return (
    <div className="mb-10 flex flex-col gap-4 border-b border-line pb-8 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-4xl md:text-5xl">{title}</h1>
        {text && <p className="mt-3 max-w-xl text-stone">{text}</p>}
      </div>
      {action}
    </div>
  );
}
