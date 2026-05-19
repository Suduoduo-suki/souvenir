interface MomentContentProps {
  content: string;
}

export function MomentContent({ content }: MomentContentProps) {
  return (
    <p className="whitespace-pre-wrap text-text-primary leading-relaxed">
      {content}
    </p>
  );
}
