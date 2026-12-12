import { GRAPH_COLORS } from "@/lib/graphs";

interface LegendProps<T> {
  items: readonly T[];
  onHover: (item: T | undefined) => void;
  onSelect?: (item: T) => void;
}

export default function Legend<T extends string | number>({
  items,
  onHover,
  onSelect,
}: LegendProps<T>) {
  return (
    <div className="legend">
      {items.map((item, i) => (
        <button
          type="button"
          key={item}
          onMouseEnter={() => onHover(item)}
          onMouseLeave={() => onHover(undefined)}
          onFocus={() => onHover(item)}
          onBlur={() => onHover(undefined)}
          onClick={() => onSelect?.(item)}
        >
          <span style={{ background: GRAPH_COLORS[i % GRAPH_COLORS.length] }} />
          {item}
        </button>
      ))}
    </div>
  );
}
