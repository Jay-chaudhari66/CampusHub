import { useEffect, useRef } from 'react'

function LightLines({
  className = '',
  linesOpacity = 0.05,
  lightsOpacity = 0.9,
  speedMultiplier = 1,
  gradientFrom = '#2462F6',
  gradientTo = '#5999F8',
  lightColor = '#ffffff',
  lineColor = '#ffffff',
  children,
}) {
  const containerRef = useRef(null)
  const animationsRef = useRef([])
  const frameRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current

    if (!container) {
      return
    }

    const lightsDown = [
      { selector: '.light4', from: -1080, to: 1080 },
      { selector: '.light5', from: -1080, to: 1080 },
      { selector: '.light6', from: -1080, to: 1080 },
      { selector: '.light7', from: -1080, to: 1080 },
      { selector: '.light8', from: -1080, to: 1080 },
      { selector: '.light11', from: -1080, to: 1080 },
      { selector: '.light12', from: -1080, to: 1080 },
      { selector: '.light13', from: -1080, to: 1080 },
      { selector: '.light14', from: -1080, to: 1080 },
      { selector: '.light15', from: -1080, to: 1080 },
      { selector: '.light16', from: -1080, to: 1080 },
    ]

    const lightsUp = [
      { selector: '.light1', from: 1080, to: -1080 },
      { selector: '.light2', from: 1080, to: -1080 },
      { selector: '.light3', from: 1080, to: -1080 },
      { selector: '.light9', from: 1080, to: -1080 },
      { selector: '.light10', from: 1080, to: -1080 },
      { selector: '.light17', from: 1080, to: -1080 },
    ]

    const allLights = [...lightsDown, ...lightsUp]

    animationsRef.current = allLights.map((light) => {
      const element = container.querySelector(light.selector)

      const duration =
        (Math.floor(Math.random() * 59) + 2) * 0.5 + 0.5

      return {
        element,
        from: light.from,
        to: light.to,
        duration: duration / speedMultiplier,
      }
    })

    const animationState = animationsRef.current.map(() => ({
      startTime:
        performance.now() - Math.random() * 5000,
    }))

    let isVisible = false

    const animate = (time) => {
      if (!isVisible) {
        frameRef.current =
          requestAnimationFrame(animate)

        return
      }

      animationsRef.current.forEach(
        (animation, index) => {
          if (!animation.element) {
            return
          }

          const state = animationState[index]

          const elapsed =
            (time - state.startTime) / 1000

          const progress =
            (elapsed % animation.duration) /
            animation.duration

          const currentY =
            animation.from +
            (animation.to - animation.from) *
              progress

          animation.element.style.transform =
            `translateY(${currentY}px)`
        },
      )

      frameRef.current =
        requestAnimationFrame(animate)
    }

    const observer =
      new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting
        },
        {
          threshold: 0,
        },
      )

    observer.observe(container)

    frameRef.current =
      requestAnimationFrame(animate)

    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(
          frameRef.current,
        )
      }

      observer.disconnect()
    }
  }, [speedMultiplier])

  return (
    <div
      ref={containerRef}
      className={[
        'absolute inset-0 flex h-full w-full justify-center overflow-hidden',
        className,
      ].join(' ')}
      style={{
        background: `linear-gradient(
          180deg,
          ${gradientFrom} 0%,
          ${gradientTo} 100%
        )`,
      }}
    >
      <svg
        className="absolute h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="none"
      >
        {/* Static Lines */}
        <g
          className="lines"
          style={{
            opacity: linesOpacity,
          }}
          fill="none"
          stroke={lineColor}
          strokeWidth="2"
        >
          <rect
            x="0"
            y="0"
            width="1920"
            height="1080"
          />

          <rect
            x="160"
            y="-100"
            width="1"
            height="1280"
          />

          <rect
            x="320"
            y="-100"
            width="1"
            height="1280"
          />

          <rect
            x="480"
            y="-100"
            width="1"
            height="1280"
          />

          <rect
            x="640"
            y="-100"
            width="1"
            height="1280"
          />

          <rect
            x="800"
            y="-100"
            width="1"
            height="1280"
          />

          <rect
            x="960"
            y="-100"
            width="1"
            height="1280"
          />

          <rect
            x="1120"
            y="-100"
            width="1"
            height="1280"
          />

          <rect
            x="1280"
            y="-100"
            width="1"
            height="1280"
          />

          <rect
            x="1440"
            y="-100"
            width="1"
            height="1280"
          />

          <rect
            x="1600"
            y="-100"
            width="1"
            height="1280"
          />

          <rect
            x="1760"
            y="-100"
            width="1"
            height="1280"
          />
        </g>

        {/* Animated Light Lines */}
        <g
          className="lights"
          style={{
            opacity: lightsOpacity,
          }}
          fill="none"
          stroke={lightColor}
          strokeWidth="3"
          strokeLinecap="round"
        >
          <path
            className="light1"
            d="M160 0 V1080"
          />

          <path
            className="light2"
            d="M320 0 V1080"
          />

          <path
            className="light3"
            d="M480 0 V1080"
          />

          <path
            className="light4"
            d="M640 0 V1080"
          />

          <path
            className="light5"
            d="M800 0 V1080"
          />

          <path
            className="light6"
            d="M960 0 V1080"
          />

          <path
            className="light7"
            d="M1120 0 V1080"
          />

          <path
            className="light8"
            d="M1280 0 V1080"
          />

          <path
            className="light9"
            d="M1440 0 V1080"
          />

          <path
            className="light10"
            d="M1600 0 V1080"
          />

          <path
            className="light11"
            d="M1760 0 V1080"
          />

          <path
            className="light12"
            d="M0 180 H1920"
          />

          <path
            className="light13"
            d="M0 360 H1920"
          />

          <path
            className="light14"
            d="M0 540 H1920"
          />

          <path
            className="light15"
            d="M0 720 H1920"
          />

          <path
            className="light16"
            d="M0 900 H1920"
          />

          <path
            className="light17"
            d="M0 1080 H1920"
          />
        </g>
      </svg>

      {children && (
        <div className="relative z-10 h-full w-full">
          {children}
        </div>
      )}
    </div>
  )
}

export default LightLines