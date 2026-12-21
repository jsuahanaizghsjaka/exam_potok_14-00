export default function Drawing({id}: {id: number}) {
  const ports = id === 5 ? 5 : 8;

  return <div className="art" aria-hidden="true">
    <svg viewBox="0 0 240 150" fill="#202627" stroke="#c3d0d1" strokeLinejoin="round">
      {id <= 3 ? <>
        {id === 3 ? <path d="M111 104h18l3 26h21l12 6H75l12-6h21z"/> : <>
          <path d="M34 115H206L226 133H14Z M14 133h212l-5 4H19Z"/>
          <path d="M48 117h144l10 9H38Z M100 127h40l4 5H96Z"/>
        </>}
        <rect x="34" y="13" width="172" height="103" rx="5"/>
        <rect x="38" y="17" width="164" height="94" rx="2"/>
        <rect x="41" y="20" width="158" height="87" fill="#344342" stroke="#ff8142"/>
        {id === 1 && <path d="M41 107L148 20h51L96 107Z M41 107L141 20h12L53 107Z"/>}
        {id === 2 && <path d="M41 94Q104 8 199 58V107H41Z M41 107Q151 106 199 29V107Z"/>}
        {id === 3 && <path d="M41 80Q130 12 199 65V107H41Z M41 58L199 101V107H41Z"/>}
      </> : id === 4 ? <>
        <rect x="32" y="23" width="176" height="109" rx="9"/>
        <rect x="44" y="41" width="152" height="82" rx="3"/>
        {[0,1,2,3].map(i => <rect key={i} x={83+i*19} y="28" width="16" height="6" rx="2"/>)}
        <path d="M55 124L64 114L174 43L178 49L66 120Z"/>
      </> : <>
        <path d="M21 71L52 37H193L219 71Z"/>
        <rect x="21" y="71" width="198" height="48" rx="3"/>
        {Array.from({length:ports}, (_,i) =>
          <g key={i} transform={'translate(' + (189-i*21) + ' 86)'}>
            <rect width="18" height="18"/>
            <rect x="2" y="2" width="14" height="13"/>
            <circle cx="5" cy="-6" r="1.6"/>
          </g>)}
        {id === 5 && <path d="M29 79h42v6H29Z"/>}
      </>}
    </svg>
  </div>
}
