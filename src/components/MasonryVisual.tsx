export type BrickBlueprintKey = 'std_brick' | 'heavy_brick' | 'block_6' | 'block_8';
export type ProcessSchematicKey = 'press' | 'curing' | 'testing' | 'fleet';

export function BrickBlueprintSvg({ variant }: { variant: BrickBlueprintKey }) {
  return (
    <div className='relative flex h-full w-full items-center justify-center bg-[#EFE9DF]'>
      <svg viewBox='0 0 360 270' className='h-full w-full' role='img' aria-hidden='true'>
        <defs>
          <pattern id={`grid-${variant}`} width='24' height='24' patternUnits='userSpaceOnUse'>
            <path d='M 24 0 L 0 0 0 24' fill='none' stroke='#1F1B16' strokeOpacity='0.06' strokeWidth='1' />
          </pattern>
        </defs>
        <rect width='360' height='270' fill={`url(#grid-${variant})`} />

        {variant === 'std_brick' && (
          <g transform='translate(58, 44)'>
            <polygon points='34,158 178,194 236,154 92,118' fill='#1F1B16' fillOpacity='0.12' />
            <polygon points='34,104 176,140 176,178 34,142' fill='#7A766E' stroke='#1F1B16' strokeWidth='1.5' strokeLinejoin='round' />
            <polygon points='176,140 232,102 232,140 176,178' fill='#5E5A53' stroke='#1F1B16' strokeWidth='1.5' strokeLinejoin='round' />
            <polygon points='34,104 90,66 232,102 176,140' fill='#98938B' stroke='#1F1B16' strokeWidth='1.5' strokeLinejoin='round' />
            <g transform='translate(-10, -44)'>
              <polygon points='46,102 188,138 188,176 46,140' fill='#858078' stroke='#1F1B16' strokeWidth='1.5' strokeLinejoin='round' />
              <polygon points='188,138 244,100 244,138 188,176' fill='#66625B' stroke='#1F1B16' strokeWidth='1.5' strokeLinejoin='round' />
              <polygon points='46,102 102,64 244,100 188,138' fill='#A6A198' stroke='#1F1B16' strokeWidth='1.5' strokeLinejoin='round' />
              <path d='M 46,102 L 188,138 L 244,100' fill='none' stroke='#FAF8F4' strokeWidth='1.2' strokeOpacity='0.6' />
            </g>
            <line x1='24' y1='188' x2='166' y2='224' stroke='#B91C1C' strokeWidth='1.5' strokeDasharray='4 3' />
            <circle cx='24' cy='188' r='3' fill='#B91C1C' />
            <circle cx='166' cy='224' r='3' fill='#B91C1C' />
            <text x='64' y='219' fill='#B91C1C' fontSize='13' fontFamily='IBM Plex Mono, monospace' fontWeight='600'>
              9&quot; × 4&quot; × 3&quot;
            </text>
          </g>
        )}

        {variant === 'heavy_brick' && (
          <g transform='translate(54, 44)'>
            <polygon points='30,162 182,202 246,154 94,114' fill='#1F1B16' fillOpacity='0.14' />
            <polygon points='30,104 180,142 180,182 30,144' fill='#67635C' stroke='#1F1B16' strokeWidth='1.5' strokeLinejoin='round' />
            <polygon points='180,142 244,98 244,138 180,182' fill='#4D4A44' stroke='#1F1B16' strokeWidth='1.5' strokeLinejoin='round' />
            <polygon points='30,104 94,60 244,98 180,142' fill='#827D75' stroke='#1F1B16' strokeWidth='1.5' strokeLinejoin='round' />
            <g transform='translate(0, -42)'>
              <polygon points='30,104 180,142 180,182 30,144' fill='#736F67' stroke='#1F1B16' strokeWidth='1.5' strokeLinejoin='round' />
              <polygon points='180,142 244,98 244,138 180,182' fill='#56534C' stroke='#1F1B16' strokeWidth='1.5' strokeLinejoin='round' />
              <polygon points='30,104 94,60 244,98 180,142' fill='#948F86' stroke='#1F1B16' strokeWidth='1.5' strokeLinejoin='round' />
              <circle cx='110' cy='95' r='1.5' fill='#1F1B16' fillOpacity='0.28' />
              <circle cx='145' cy='108' r='1.5' fill='#1F1B16' fillOpacity='0.28' />
              <circle cx='168' cy='99' r='1.5' fill='#1F1B16' fillOpacity='0.28' />
            </g>
            <line x1='190' y1='190' x2='254' y2='146' stroke='#B91C1C' strokeWidth='1.5' />
            <circle cx='190' cy='190' r='3' fill='#B91C1C' />
            <circle cx='254' cy='146' r='3' fill='#B91C1C' />
            <text x='174' y='206' fill='#B91C1C' fontSize='13' fontFamily='IBM Plex Mono, monospace' fontWeight='600'>
              9&quot; × 4.5&quot; × 3&quot;
            </text>
          </g>
        )}

        {variant === 'block_6' && (
          <g transform='translate(46, 30)'>
            <polygon points='54,192 178,224 252,174 128,142' fill='#1F1B16' fillOpacity='0.14' />
            <polygon points='14,166 64,179 64,195 14,182' fill='none' stroke='#5E554A' strokeWidth='1.2' strokeDasharray='3 3' />
            <polygon points='14,166 32,154 82,167 64,179' fill='none' stroke='#5E554A' strokeWidth='1.2' strokeDasharray='3 3' />
            <text x='14' y='210' fill='#3D362E' fontSize='12' fontFamily='IBM Plex Mono, monospace' fontWeight='600'>
              1:4
            </text>
            <polygon points='84,78 208,110 208,204 84,172' fill='#7D7971' stroke='#1F1B16' strokeWidth='1.5' strokeLinejoin='round' />
            <polygon points='208,110 264,72 264,166 208,204' fill='#5E5B54' stroke='#1F1B16' strokeWidth='1.5' strokeLinejoin='round' />
            <polygon points='84,78 140,40 264,72 208,110' fill='#9B978E' stroke='#1F1B16' strokeWidth='1.5' strokeLinejoin='round' />
            <path d='M 84,78 L 208,110 L 264,72' fill='none' stroke='#FAF8F4' strokeWidth='1.2' strokeOpacity='0.55' />
            <line x1='276' y1='72' x2='276' y2='166' stroke='#B91C1C' strokeWidth='1.5' />
            <circle cx='276' cy='72' r='3' fill='#B91C1C' />
            <circle cx='276' cy='166' r='3' fill='#B91C1C' />
            <text x='144' y='225' fill='#B91C1C' fontSize='13' fontFamily='IBM Plex Mono, monospace' fontWeight='600'>
              12&quot; × 6&quot; × 8&quot;
            </text>
          </g>
        )}

        {variant === 'block_8' && (
          <g transform='translate(44, 28)'>
            <polygon points='46,192 178,226 270,164 138,130' fill='#1F1B16' fillOpacity='0.15' />
            <polygon points='54,78 182,110 182,206 54,174' fill='#6E6A62' stroke='#1F1B16' strokeWidth='1.5' strokeLinejoin='round' />
            <polygon points='182,110 262,56 262,152 182,206' fill='#504D47' stroke='#1F1B16' strokeWidth='1.5' strokeLinejoin='round' />
            <polygon points='54,78 134,24 262,56 182,110' fill='#8C877E' stroke='#1F1B16' strokeWidth='1.5' strokeLinejoin='round' />
            <path d='M 54,78 L 182,110 L 262,56' fill='none' stroke='#FAF8F4' strokeWidth='1.2' strokeOpacity='0.5' />
            <line x1='190' y1='212' x2='270' y2='158' stroke='#B91C1C' strokeWidth='1.5' />
            <circle cx='190' cy='212' r='3' fill='#B91C1C' />
            <circle cx='270' cy='158' r='3' fill='#B91C1C' />
            <text x='158' y='229' fill='#B91C1C' fontSize='13' fontFamily='IBM Plex Mono, monospace' fontWeight='600'>
              12&quot; × 8&quot; × 8&quot;
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

export function ProcessSchematicSvg({ variant }: { variant: ProcessSchematicKey }) {
  return (
    <div className='relative flex h-full w-full items-center justify-center bg-[#EFE9DF]'>
      <svg viewBox='0 0 360 270' className='h-full w-full' role='img' aria-hidden='true'>
        <defs>
          <pattern id={`proc-${variant}`} width='24' height='24' patternUnits='userSpaceOnUse'>
            <path d='M 24 0 L 0 0 0 24' fill='none' stroke='#1F1B16' strokeOpacity='0.06' strokeWidth='1' />
          </pattern>
        </defs>
        <rect width='360' height='270' fill={`url(#proc-${variant})`} />

        {variant === 'press' && (
          <g transform='translate(50, 32)'>
            <rect x='30' y='16' width='200' height='14' rx='2' fill='#1F1B16' />
            <rect x='38' y='30' width='12' height='170' fill='#5E554A' />
            <rect x='210' y='30' width='12' height='170' fill='#5E554A' />
            <rect x='114' y='30' width='32' height='46' fill='#7B7266' stroke='#1F1B16' strokeWidth='1.5' />
            <rect x='74' y='76' width='112' height='14' rx='2' fill='#B91C1C' />
            <line x1='90' y1='52' x2='90' y2='70' stroke='#B91C1C' strokeWidth='1.5' />
            <line x1='170' y1='52' x2='170' y2='70' stroke='#B91C1C' strokeWidth='1.5' />
            <rect x='66' y='118' width='38' height='28' rx='2' fill='#858078' stroke='#1F1B16' strokeWidth='1.5' />
            <rect x='111' y='118' width='38' height='28' rx='2' fill='#858078' stroke='#1F1B16' strokeWidth='1.5' />
            <rect x='156' y='118' width='38' height='28' rx='2' fill='#858078' stroke='#1F1B16' strokeWidth='1.5' />
            <rect x='50' y='148' width='160' height='14' rx='2' fill='#1F1B16' />
            <line x1='24' y1='200' x2='236' y2='200' stroke='#1F1B16' strokeWidth='1.5' />
          </g>
        )}

        {variant === 'curing' && (
          <g transform='translate(40, 44)'>
            {[0, 1, 2].map((row) => (
              <g key={row} transform={`translate(0, ${row * 34})`}>
                <rect x='46' y='78' width='62' height='28' rx='2' fill='#7A766E' stroke='#1F1B16' strokeWidth='1.5' />
                <rect x='114' y='78' width='62' height='28' rx='2' fill='#858078' stroke='#1F1B16' strokeWidth='1.5' />
                <rect x='182' y='78' width='62' height='28' rx='2' fill='#7A766E' stroke='#1F1B16' strokeWidth='1.5' />
              </g>
            ))}
            <line x1='30' y1='26' x2='260' y2='26' stroke='#1F1B16' strokeWidth='2' />
            {[74, 145, 214].map((x) => (
              <g key={x}>
                <circle cx={x} cy='26' r='3.5' fill='#B91C1C' />
                <line x1={x} y1='34' x2={x - 10} y2='62' stroke='#5E554A' strokeWidth='1.2' strokeDasharray='3 3' />
                <line x1={x} y1='34' x2={x} y2='64' stroke='#5E554A' strokeWidth='1.2' strokeDasharray='3 3' />
                <line x1={x} y1='34' x2={x + 10} y2='62' stroke='#5E554A' strokeWidth='1.2' strokeDasharray='3 3' />
              </g>
            ))}
            <text x='46' y='204' fill='#3D362E' fontSize='13' fontFamily='IBM Plex Mono, monospace' fontWeight='600'>
              7 - 10d
            </text>
          </g>
        )}

        {variant === 'testing' && (
          <g transform='translate(48, 36)'>
            <rect x='74' y='92' width='132' height='74' rx='2' fill='#858078' stroke='#1F1B16' strokeWidth='1.5' />
            <path d='M 58 64 L 58 178 L 214 178' fill='none' stroke='#1F1B16' strokeWidth='4' strokeLinecap='square' />
            <rect x='74' y='146' width='20' height='20' fill='none' stroke='#B91C1C' strokeWidth='1.5' />
            <circle cx='84' cy='156' r='2' fill='#B91C1C' />
            <line x1='140' y1='34' x2='140' y2='82' stroke='#B91C1C' strokeWidth='2' />
            <polygon points='134,76 146,76 140,86' fill='#B91C1C' />
            <rect x='96' y='24' width='88' height='12' rx='2' fill='#1F1B16' />
            <text x='74' y='208' fill='#B91C1C' fontSize='13' fontFamily='IBM Plex Mono, monospace' fontWeight='600'>
              90° · M30
            </text>
          </g>
        )}

        {variant === 'fleet' && (
          <g transform='translate(32, 48)'>
            <rect x='26' y='88' width='168' height='46' rx='2' fill='none' stroke='#1F1B16' strokeWidth='1.8' />
            <rect x='34' y='96' width='152' height='14' fill='#858078' stroke='#1F1B16' strokeWidth='1' />
            <rect x='34' y='112' width='152' height='14' fill='#6E6A62' stroke='#1F1B16' strokeWidth='1' />
            <circle cx='78' cy='148' r='16' fill='#1F1B16' />
            <circle cx='78' cy='148' r='6' fill='#EFE9DF' />
            <circle cx='144' cy='148' r='16' fill='#1F1B16' />
            <circle cx='144' cy='148' r='6' fill='#EFE9DF' />
            <line x1='194' y1='130' x2='216' y2='130' stroke='#1F1B16' strokeWidth='2' />
            <path d='M 216 90 L 274 90 L 284 128 L 216 128 Z' fill='#B91C1C' stroke='#1F1B16' strokeWidth='1.5' strokeLinejoin='round' />
            <circle cx='226' cy='146' r='20' fill='#1F1B16' />
            <circle cx='226' cy='146' r='7' fill='#EFE9DF' />
            <circle cx='274' cy='154' r='12' fill='#1F1B16' />
            <circle cx='274' cy='154' r='4' fill='#EFE9DF' />
            <line x1='14' y1='168' x2='296' y2='168' stroke='#1F1B16' strokeWidth='1.5' />
            <text x='26' y='64' fill='#3D362E' fontSize='13' fontFamily='IBM Plex Mono, monospace' fontWeight='600'>
              2,800 - 7,000
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
