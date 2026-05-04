type SuggestionListProps = {
  title: string;
  items: string[];
  markInference?: boolean;
};

export function SuggestionList({ title, items, markInference = false }: SuggestionListProps) {
  return (
    <section className="rounded-3xl border bg-white/85 p-5">
      <h3 className="text-lg font-semibold">{title}</h3>
      {items.length > 0 ? (
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li key={item} className="rounded-2xl bg-muted/45 p-4 text-sm leading-7 text-muted-foreground">
              {markInference ? (
                <span className="mr-2 rounded-full bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-800">
                  推测
                </span>
              ) : null}
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-muted-foreground">原文未明确说明。</p>
      )}
    </section>
  );
}
