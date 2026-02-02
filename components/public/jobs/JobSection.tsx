export default function JobSection({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="border border-default-200 rounded-xl p-4 bg-content1">
      <div className="text-default-700 leading-relaxed">{children}</div>
    </div>
  );
}
