import {author, group} from '../data/author';
import Navigation from '../components/Navigation';
import Link from 'next/link';
import './globals.css';

export const metadata = { title: 'Инвентарь лаборатории' };

export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="ru"><body>
    <header><div className="wrap flex items-center justify-between flex-wrap gap-3">
      <Link href="/" className="flex items-center gap-3 font-bold text-xl">
        <span className="logo"></span>Инвентарь лаборатории
      </Link>
      <Navigation />
    </div></header>
    <main className="wrap">{children}</main>
    <footer>{author} <span>•</span> {group}</footer>
  </body></html>
}

