import type { ListItem } from "@/lib/content";
import { ArrowUpRightIcon } from "./Icons";

export function ListRows({ items }: { items: ListItem[] }) {
  return (
    <ul className="rows">
      {items.map((item) => {
        const body = (
          <>
            <span className="row-text">
              {item.type && <span className="row-type">{item.type}</span>}
              <span className="row-title">{item.name}</span>
            </span>
            {item.href && <ArrowUpRightIcon className="row-arrow" width={16} height={16} />}
          </>
        );
        return (
          <li key={item.name}>
            {item.href ? (
              <a className="row" href={item.href} target="_blank" rel="noopener noreferrer">
                {body}
              </a>
            ) : (
              <div className="row">{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
