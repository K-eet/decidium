interface SectionBarProps {
  left: string;
  right?: string;
}

export default function SectionBar({ left, right }: SectionBarProps) {
  return (
    <div className="bg-ink text-paper px-8 py-1.5 flex items-center gap-3">
      <span className="text-[10px] uppercase tracking-widest font-bold font-body">{left}</span>
      {right && (
        <>
          <span className="w-1 h-1 rounded-full bg-paper opacity-50" />
          <span className="text-[10px] uppercase tracking-widest font-bold font-body">{right}</span>
        </>
      )}
    </div>
  );
}
