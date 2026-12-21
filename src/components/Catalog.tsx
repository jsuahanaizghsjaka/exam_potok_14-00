'use client';

import { useEffect, useState } from 'react';
import { LAB_EQUIPMENT } from '../data/equipment';
import EquipmentCard from './EquipmentCard';

const key = 'lab.favorites';
const categories = Array.from(new Set(LAB_EQUIPMENT.map(item => item.category)));

export default function Catalog() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Все');
  const [order, setOrder] = useState('default');
  const [only, setOnly] = useState(false);
  const [ids, setIds] = useState<number[]>([]);

  const items = LAB_EQUIPMENT
    .filter(item => item.name.toLowerCase().includes(query.trim().toLowerCase()))
    .filter(item => category === 'Все' || item.category === category)
    .filter(item => !only || ids.includes(item.id));
  if (order !== 'default') {
    items.sort((a, b) => order === 'asc' ? a.quantity - b.quantity : b.quantity - a.quantity);
  }

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? '[]');
      if (Array.isArray(saved)) {
        setIds(LAB_EQUIPMENT.filter(item => saved.includes(item.id)).map(item => item.id));
      }
    } catch { setIds([]); }
  }, []);

  function toggle(id: number) {
    const next = ids.includes(id) ? ids.filter(n => n !== id) : [...ids, id];
    setIds(next);
    try { localStorage.setItem(key, JSON.stringify(next)); }
    catch { /* При запрете записи отметки останутся в памяти страницы. */ }
  }

  return <>
    <div className="title flex items-center justify-between"><h1>Оборудование</h1><span>Показано {items.length} из {LAB_EQUIPMENT.length}</span></div>
    <div className="tools grid gap-3 md:grid-cols-2 lg:grid-cols-[1fr_180px_170px_auto] mb-6">
      <input type="search" aria-label="Поиск" placeholder="Поиск по названию" value={query}
        onChange={e => setQuery(e.target.value)} />
      <select aria-label="Категория" value={category} onChange={e => setCategory(e.target.value)}>
        <option value="Все">Все категории</option>
        {categories.map(c => <option key={c}>{c}</option>)}
      </select>
      <select aria-label="Сортировка" value={order} onChange={e => setOrder(e.target.value)}>
        <option value="default">По порядку</option>
        <option value="asc">Количество ↑</option>
        <option value="desc">Количество ↓</option>
      </select>
      <button className="filter" aria-pressed={only} onClick={() => setOnly(!only)}>
        Только отмеченные ({ids.length})
      </button>
    </div>
    <div className="devices grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {items.map(item => <EquipmentCard key={item.id} item={item}
        marked={ids.includes(item.id)} onToggle={toggle} />)}
    </div>
    {!items.length && <article className="text-center">
      <h2 className="text-2xl font-bold">Оборудование не найдено</h2>
      <button onClick={() => {setQuery(''); setCategory('Все'); setOnly(false); setOrder('default');}}>
        Сбросить фильтры
      </button>
    </article>}
  </>;
}

