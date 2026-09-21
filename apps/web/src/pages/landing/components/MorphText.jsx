import { useId } from 'react'

function MorphText({
  words = [
    'CONNECTED.',
    'LEARN.',
    'GROW.',
    'DISCOVER.',
  ],
  interval = 2800,
  fontSize = 'clamp(3rem, 7vw, 6.5rem)',
  className = '',
}) {
  const uid = useId().replace(/:/g, '')

  const totalDuration =
    (interval / 1000) * words.length

  const wordDuration =
    interval / 1000

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
    >
      <div
        className="relative flex items-center justify-center"
        style={{
          height: '1.15em',
          minWidth: '10ch',
          fontSize,
        }}
      >
        {words.map((word, index) => (
          <span
            key={`${word}-${index}-${uid}`}
            className="absolute left-1/2 top-1/2 whitespace-nowrap bg-gradient-to-r from-indigo-300 via-violet-300 to-blue-300 bg-clip-text font-heading font-bold tracking-[-0.055em] text-transparent"
            style={{
              transform:
                'translate(-50%, -50%)',
              opacity: 0,
              animationName:
                'campushub-morph',
              animationDuration:
                `${totalDuration}s`,
              animationDelay:
                `${index * wordDuration}s`,
              animationTimingFunction:
                'ease-in-out',
              animationIterationCount:
                'infinite',
              animationFillMode:
                'both',
            }}
          >
            {word}
          </span>
        ))}
      </div>

      <style>{`
        @keyframes campushub-morph {
          0% {
            opacity: 0;
            filter: blur(14px);
            transform:
              translate(-50%, -50%)
              scale(0.92);
          }

          8% {
            opacity: 0;
            filter: blur(10px);
          }

          15% {
            opacity: 1;
            filter: blur(0);
            transform:
              translate(-50%, -50%)
              scale(1);
          }

          35% {
            opacity: 1;
            filter: blur(0);
            transform:
              translate(-50%, -50%)
              scale(1);
          }

          45% {
            opacity: 0;
            filter: blur(12px);
            transform:
              translate(-50%, -50%)
              scale(1.04);
          }

          50%,
          100% {
            opacity: 0;
            filter: blur(14px);
            transform:
              translate(-50%, -50%)
              scale(1.08);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .morph-word {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  )
}

export default MorphText