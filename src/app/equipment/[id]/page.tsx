import Drawing from '../../../components/Drawing';
import Link from 'next/link';
import { LAB_EQUIPMENT } from '../../../data/equipment';

export default async function Details({params}: {params: Promise<{id:string}>}) {
  const { id } = await params;
  const item = LAB_EQUIPMENT.find(device => String(device.id) === id);
  return <article>
    {item ? <>
      <p className="tag">{item.category} / № {item.id}</p>
      <h1>{item.name}</h1>
      <Drawing id={item.id} />
      <div><span className="badge" data-status={item.status}>{item.status}</span>　{item.quantity} шт.</div>
      <strong>{item.shortDesc}</strong>
      <p>{item.fullDesc}</p>
      <h2 className="font-bold text-xl">Характеристики</h2>
      <ul className="list-disc pl-5">{item.specs.map(spec => <li key={spec}>{spec}</li>)}</ul>
    </> : <>
      <p className="tag">Каталог / № {id}</p>
      <h1>Оборудование не найдено</h1>
      <p>В каталоге нет устройства с таким номером. Проверьте адрес или выберите другую карточку.</p>
    </>}
    <Link href="/">← Назад к каталогу</Link>
  </article>
}

