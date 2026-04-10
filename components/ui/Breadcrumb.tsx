import Link from 'next/link';
import type { BreadcrumbItem } from '../../lib/types';

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      {items.map((item, i) => (
        <span key={item.href}>
          {i > 0 && <span className="breadcrumb-sep" aria-hidden="true">/</span>}
          {i < items.length - 1 ? (
            <Link href={item.href}>{item.name}</Link>
          ) : (
            <span aria-current="page">{item.name}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
