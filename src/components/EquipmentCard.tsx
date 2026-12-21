import Link from 'next/link';
import type { LabItem } from '../data/equipment';
import Drawing from './Drawing';

type CardProps = {
  item: LabItem;
  marked: boolean;
  onToggle: (id: number) => void;
};

export default function EquipmentCard({ item, marked, onToggle }: CardProps) {
  return <div className="card relative">
    <Link href={'/equipment/' + item.id} className="flex flex-col h-full">
      <div className="tag">
        <span>{String(item.id).padStart(2, '0')}</span> {item.category}
      </div>
      <Drawing id={item.id} />
      <h2>{item.name.replace(/^(Ноутбук|Монитор|Графический планшет|Маршрутизатор|Коммутатор) /, '')}</h2>
      <p>{item.shortDesc}</p>
      <div className="stock flex items-center justify-between mt-auto">
        <span className="badge" data-status={item.status}>{item.status}</span>
        <b>{item.quantity} шт.</b>
      </div>
    </Link>
    <button className="star" aria-label={'Отметить: ' + item.name}
      aria-pressed={marked} onClick={() => onToggle(item.id)}>
      {marked ? '★' : '☆'}
    </button>
  </div>
}
