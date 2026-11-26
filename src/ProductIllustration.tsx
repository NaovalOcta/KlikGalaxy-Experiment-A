export function ProductIllustration({ type, gaming }: { type: string; gaming: boolean }) {
  let drawing
  switch (type) {
    case 'laptop':
      drawing = (
        <>
          <rect className="device-case" x="31" y="12" width="98" height="58" rx={gaming ? '3' : '6'} />
          <rect className="device-inset" x="37" y="18" width="86" height="46" rx="2" />
          {gaming ? (
            <path className="device-detail" d="m46 55 25-24 12 12 17-13 14 14m-31-1 11 12" />
          ) : (
            <path className="device-detail" d="M50 29h60v24H50zM50 36h60m-45 0v17m6-11h28m-28 5h19" />
          )}
          <path className="device-case" d="M31 70h98l15 11v3a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4v-3l15-11Z" />
          <path className="device-detail" d="M16 81h128m-75-4h22" />
        </>
      )
      break
    case 'ssd':
      drawing = (
        <g transform="rotate(-18 80 50)">
          <rect className="device-case" x="18" y="31" width="124" height="38" rx="5" />
          <path className="device-inset" d="M142 38h8v8h-8m0 6h8v10h-8" />
          <rect className="device-inset" x="36" y="39" width="26" height="22" rx="2" />
          <rect className="device-inset" x="69" y="39" width="26" height="22" rx="2" />
          <rect className="device-inset" x="103" y="44" width="20" height="12" rx="2" />
          <circle className="device-detail" cx="26" cy="50" r="3" />
          <path className="device-detail" d="M128 41h9m-9 9h9m-9 9h9" />
        </g>
      )
      break
    case 'kabel-daya':
      drawing = (
        <>
          <path className="device-wire" d="M49 25h52a15 15 0 0 1 0 30H59a14 14 0 1 0 0 28h52" />
          <rect className="device-case" x="25" y="17" width="24" height="16" rx="4" />
          <path className="device-inset" d="M25 20h-9v10h9" />
          <rect className="device-case" x="111" y="75" width="24" height="16" rx="4" />
          <path className="device-inset" d="M135 78h9v10h-9" />
        </>
      )
      break
    case 'dudukan-laptop':
      drawing = (
        <>
          <path className="device-case" d="M27 22h82l25 38H51l-24-38Z" />
          <path className="device-inset" d="M37 27h67l18 27H55L37 27Z" />
          <path className="device-detail" d="m62 34 9 13m4-13 9 13m4-13 9 13" />
          <path className="device-case" d="M63 60h13L65 79h45l14-19h10l-16 28H48l15-28Z" />
        </>
      )
      break
    default:
      drawing = <rect className="device-case" x="48" y="21" width="64" height="59" rx="8" />
  }

  return <svg viewBox="0 0 160 100" aria-hidden="true" focusable="false">{drawing}</svg>
}
