export function CaseMetricValue({
  value,
  variant = "story",
  animate = false,
}: {
  value: string;
  variant?: "story" | "card";
  animate?: boolean;
}) {
  const parts = /^([^\d]*)(\d+(?:[.,]\d+)?)(?:([–-])(\d+(?:[.,]\d+)?))?(%?)(.*)$/u.exec(value);
  const [, prefix = "", number = value, rangeSeparator = "", rangeEnd = "", percent = "", suffix = ""] = parts ?? [];
  const numberSize = variant === "story"
    ? "lg:text-[clamp(72px,8vw,120px)]"
    : value.length > 6 ? "text-[length:min(96px,23cqw)]" : "text-[length:min(96px,36cqw)]";

  const renderNumber = (digits: string) => parts && animate ? (
    <span data-counter data-counter-value={digits}>{digits}</span>
  ) : digits;

  return (
    <p className={`flex max-w-full items-baseline whitespace-nowrap text-text-primary ${variant === "story" ? "justify-center" : "w-full"}`}>
      {prefix ? <span className="mr-4 text-h3 font-normal lg:text-h2">{prefix}</span> : null}
      <span className={`shrink-0 text-display-l font-normal leading-none [font-variant-numeric:lining-nums_tabular-nums] ${numberSize}`}>
        {renderNumber(number)}
        {rangeEnd ? <>{rangeSeparator}{renderNumber(rangeEnd)}</> : null}
        {percent}
      </span>
      {suffix ? <span className="ml-4 text-h4 font-normal lg:text-h3">{suffix}</span> : null}
    </p>
  );
}
