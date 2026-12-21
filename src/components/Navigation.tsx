'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const about = usePathname() === '/about';
  return <nav className="flex gap-6">
    <Link href="/" aria-current={about ? undefined : 'page'}>Каталог</Link>
    <Link href="/about" aria-current={about ? 'page' : undefined}>О проекте</Link>
  </nav>;
}
