const PETALS = [
  { id: 1, type: 'leaf', left: '4%', size: 18, duration: 15, delay: 0, sway: 28, opacity: 0.55, color: '#A5A58D' },
  { id: 2, type: 'petal', left: '12%', size: 14, duration: 13, delay: -4, sway: -22, opacity: 0.6, color: '#E5D3B5' },
  { id: 3, type: 'flower', left: '21%', size: 18, duration: 18, delay: -9, sway: 32, opacity: 0.65, color: '#F8F5EF', center: '#C8AD83' },
  { id: 4, type: 'leaf', left: '30%', size: 15, duration: 16, delay: -2, sway: -26, opacity: 0.45, color: '#C8AD83', desktopOnly: true },
  { id: 5, type: 'petal', left: '39%', size: 12, duration: 12, delay: -7, sway: 20, opacity: 0.55, color: '#DFD5C5' },
  { id: 6, type: 'flower', left: '48%', size: 16, duration: 19, delay: -12, sway: -30, opacity: 0.58, color: '#FEFCF9', center: '#B89554', desktopOnly: true },
  { id: 7, type: 'leaf', left: '56%', size: 17, duration: 14, delay: -5, sway: 24, opacity: 0.52, color: '#A5A58D' },
  { id: 8, type: 'petal', left: '64%', size: 13, duration: 17, delay: -10, sway: -18, opacity: 0.58, color: '#C8AD83' },
  { id: 9, type: 'flower', left: '72%', size: 19, duration: 20, delay: -3, sway: 28, opacity: 0.6, color: '#F8F5EF', center: '#C8AD83', desktopOnly: true },
  { id: 10, type: 'leaf', left: '80%', size: 16, duration: 15, delay: -8, sway: -24, opacity: 0.48, color: '#A5A58D' },
  { id: 11, type: 'petal', left: '88%', size: 14, duration: 13.5, delay: -1, sway: 22, opacity: 0.55, color: '#E5D3B5' },
  { id: 12, type: 'flower', left: '94%', size: 16, duration: 18.5, delay: -11, sway: -26, opacity: 0.62, color: '#FEFCF9', center: '#C8AD83' },
  { id: 13, type: 'petal', left: '16%', size: 11, duration: 16.5, delay: -14, sway: -20, opacity: 0.45, color: '#C8AD83', desktopOnly: true },
  { id: 14, type: 'leaf', left: '43%', size: 14, duration: 21, delay: -6, sway: 26, opacity: 0.42, color: '#A5A58D', desktopOnly: true },
  { id: 15, type: 'petal', left: '68%', size: 15, duration: 14.5, delay: -13, sway: 30, opacity: 0.52, color: '#E9E0D3', desktopOnly: true },
  { id: 16, type: 'flower', left: '84%', size: 15, duration: 22, delay: -15, sway: -22, opacity: 0.5, color: '#F8F5EF', center: '#B89554' },
]

function LeafShape({ color }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
      <path
        d="M4 20C4 11 10 4 20 4C20 14 13 20 4 20Z"
        fill={color}
      />
      <path
        d="M5 19L15 9"
        stroke="#F8F5EF"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  )
}

function PetalShape({ color }) {
  return (
    <svg viewBox="0 0 20 24" fill="none" className="w-full h-full">
      <path
        d="M10 2C14.5 6 17 11 16 16C15 19.8 12.8 22 10 22C7.2 22 5 19.8 4 16C3 11 5.5 6 10 2Z"
        fill={color}
      />
    </svg>
  )
}

function FlowerShape({ color, center }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-full h-full drop-shadow-[0_1px_2px_rgba(70,58,50,0.18)]">
      <ellipse cx="12" cy="6.2" rx="3.1" ry="4.2" fill={color} />
      <ellipse cx="17.5" cy="10.2" rx="3.1" ry="4.2" transform="rotate(72 17.5 10.2)" fill={color} />
      <ellipse cx="15.4" cy="16.7" rx="3.1" ry="4.2" transform="rotate(144 15.4 16.7)" fill={color} />
      <ellipse cx="8.6" cy="16.7" rx="3.1" ry="4.2" transform="rotate(216 8.6 16.7)" fill={color} />
      <ellipse cx="6.5" cy="10.2" rx="3.1" ry="4.2" transform="rotate(288 6.5 10.2)" fill={color} />
      <circle cx="12" cy="12" r="2.1" fill={center} />
    </svg>
  )
}

/**
 * Lightweight, non-interactive overlay of gently falling sage leaves,
 * champagne petals, and ivory blossoms matching the invitation palette.
 */
export function FallingPetals({ active }) {
  if (!active) return null

  return (
    <div
      aria-hidden="true"
      className="falling-petals-layer pointer-events-none fixed inset-0 z-20 overflow-hidden"
    >
      {PETALS.map((petal) => (
        <span
          key={petal.id}
          className={`falling-petal-drop absolute top-0 ${
            petal.desktopOnly ? 'hidden sm:block' : 'block'
          }`}
          style={{
            left: petal.left,
            width: petal.size * 1.35,
            height: petal.size * 1.35,
            opacity: Math.min(petal.opacity + 0.2, 0.9),
            '--petal-duration': `${petal.duration * 0.75}s`,
            '--petal-delay': `${petal.delay}s`,
            '--petal-sway': `${petal.sway}px`,
            '--petal-sway-duration': `${Math.max(4, petal.duration * 0.34)}s`,
          }}
        >
          <span className="falling-petal-sway block w-full h-full">
            {petal.type === 'leaf' && <LeafShape color={petal.color} />}
            {petal.type === 'petal' && <PetalShape color={petal.color} />}
            {petal.type === 'flower' && (
              <FlowerShape color={petal.color} center={petal.center} />
            )}
          </span>
        </span>
      ))}
    </div>
  )
}
