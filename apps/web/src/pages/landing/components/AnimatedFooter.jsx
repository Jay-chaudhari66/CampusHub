import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const DEFAULT_ASCII_CHARS =
  '........:::=+xX#0369'

const HIGHLIGHT_LIFETIME = 300
const CLUSTER_SIZE = 10
const PARALLAX_EASE = 0.05

function buildAsciiCells(
  image,
  columns,
  asciiChars,
) {
  const aspectRatio =
    image.naturalWidth /
      image.naturalHeight || 1

  const rows = Math.max(
    1,
    Math.round(columns / aspectRatio),
  )

  const sampler =
    document.createElement('canvas')

  sampler.width = columns
  sampler.height = rows

  const ctx =
    sampler.getContext('2d')

  const cells = new Map()

  if (!ctx) {
    return {
      rows,
      cells,
    }
  }

  ctx.drawImage(
    image,
    0,
    0,
    columns,
    rows,
  )

  const pixels = ctx.getImageData(
    0,
    0,
    columns,
    rows,
  ).data

  const backgroundCharIndex =
    asciiChars.lastIndexOf('.')

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      const offset =
        (row * columns + col) * 4

      const brightness =
        (
          pixels[offset] * 0.299 +
          pixels[offset + 1] * 0.587 +
          pixels[offset + 2] * 0.114
        ) / 255

      const charIndex = Math.min(
        asciiChars.length - 1,
        Math.floor(
          (1 - brightness) *
            asciiChars.length,
        ),
      )

      if (
        charIndex <=
        backgroundCharIndex
      ) {
        continue
      }

      cells.set(
        `${col},${row}`,
        {
          col,
          row,
          char: asciiChars[charIndex],
          highlightEndTime: 0,
        },
      )
    }
  }

  return {
    rows,
    cells,
  }
}

function highlightCluster(
  cells,
  startCell,
) {
  const now = Date.now()

  startCell.highlightEndTime =
    now + HIGHLIGHT_LIFETIME

  const steps =
    Math.floor(
      Math.random() * CLUSTER_SIZE,
    ) + 1

  const visited = [startCell]

  let current = startCell

  for (
    let step = 0;
    step < steps;
    step++
  ) {
    const neighbours = []

    for (
      let dy = -1;
      dy <= 1;
      dy++
    ) {
      for (
        let dx = -1;
        dx <= 1;
        dx++
      ) {
        if (
          dx === 0 &&
          dy === 0
        ) {
          continue
        }

        const neighbour =
          cells.get(
            `${current.col + dx},${current.row + dy}`,
          )

        if (
          neighbour &&
          !visited.includes(neighbour)
        ) {
          neighbours.push(neighbour)
        }
      }
    }

    if (!neighbours.length) {
      break
    }

    const next =
      neighbours[
        Math.floor(
          Math.random() *
            neighbours.length,
        )
      ]

    next.highlightEndTime =
      now +
      HIGHLIGHT_LIFETIME +
      step * 10

    visited.push(next)

    current = next
  }
}

function AnimatedFooter({
  headingLines = ['CampusHub'],

  leftImage = '',
  rightImage = '',

  background = '#050505',

  textColor = '#ffffff',

  charColor = '#6366f1',

  hoverColor = '#a78bfa',

  hoverCharColor = '#050505',

  asciiChars =
    DEFAULT_ASCII_CHARS,

  columns = 70,

  cellSize = 14,

  fontSize = 12,

  parallaxStrength = 16,

  hoverRadius = 7,
}) {
  const rootRef = useRef(null)

  const leftWrapRef =
    useRef(null)

  const rightWrapRef =
    useRef(null)

  const leftCanvasRef =
    useRef(null)

  const rightCanvasRef =
    useRef(null)

  const contentRef =
    useRef(null)

  const badgeRef =
    useRef(null)

  const descriptionRef =
    useRef(null)

  const headingRef =
    useRef(null)

  useEffect(() => {
    const root =
      rootRef.current

    const leftWrap =
      leftWrapRef.current

    const rightWrap =
      rightWrapRef.current

    const leftCanvas =
      leftCanvasRef.current

    const rightCanvas =
      rightCanvasRef.current

    const content =
      contentRef.current

    const badge =
      badgeRef.current

    const description =
      descriptionRef.current

    const heading =
      headingRef.current

    if (
      !root ||
      !leftWrap ||
      !rightWrap ||
      !content ||
      !heading
    ) {
      return
    }

    const ctx =
      gsap.context(() => {
        /*
         * --------------------------------------------------
         * HEADING CHARACTERS
         * --------------------------------------------------
         */

        const characters =
          heading.querySelectorAll(
            '[data-af-char]',
          )

        /*
         * Start completely below the mask.
         */
        gsap.set(
          characters,
          {
            yPercent: 120,
            opacity: 0,
          },
        )

        /*
         * Other content starts slightly lower.
         */
        gsap.set(
          content,
          {
            y: 35,
            opacity: 0,
          },
        )

        if (badge) {
          gsap.set(
            badge,
            {
              y: 20,
              opacity: 0,
            },
          )
        }

        if (description) {
          gsap.set(
            description,
            {
              y: 20,
              opacity: 0,
            },
          )
        }

        /*
         * --------------------------------------------------
         * MAIN REVEAL
         * --------------------------------------------------
         */

        const animateIn = () => {
          const timeline =
            gsap.timeline()

          timeline.to(
            content,
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: 'power3.out',
            },
          )

          if (badge) {
            timeline.to(
              badge,
              {
                y: 0,
                opacity: 1,
                duration: 0.6,
                ease: 'power3.out',
              },
              '-=0.55',
            )
          }

          if (description) {
            timeline.to(
              description,
              {
                y: 0,
                opacity: 1,
                duration: 0.65,
                ease: 'power3.out',
              },
              '-=0.4',
            )
          }

          timeline.to(
            characters,
            {
              yPercent: 0,
              opacity: 1,
              duration: 1.15,
              ease: 'power4.out',
              stagger: {
                each: 0.055,
                from: 'center',
              },
            },
            '-=0.2',
          )
        }

        const animateOut = () => {
          gsap.to(
            characters,
            {
              yPercent: 120,
              opacity: 0,
              duration: 0.45,
              ease: 'power2.in',
              stagger: {
                each: 0.02,
                from: 'center',
              },
            },
          )
        }

        /*
         * --------------------------------------------------
         * ASCII HANDS
         * --------------------------------------------------
         */

        const hands = []

        const setupHand = (
          image,
          canvas,
          direction,
        ) => {
          const result =
            buildAsciiCells(
              image,
              columns,
              asciiChars,
            )

          if (
            !result.cells.size
          ) {
            return
          }

          const {
            rows,
            cells,
          } = result

          const dpr =
            Math.min(
              window.devicePixelRatio ||
                1,
              2,
            )

          canvas.width =
            columns *
            cellSize *
            dpr

          canvas.height =
            rows *
            cellSize *
            dpr

          const context =
            canvas.getContext(
              '2d',
            )

          if (!context) {
            return
          }

          context.setTransform(
            dpr,
            0,
            0,
            dpr,
            0,
            0,
          )

          context.font =
            `${fontSize}px monospace`

          context.textAlign =
            'center'

          context.textBaseline =
            'alphabetic'

          const metrics =
            context.measureText('X')

          const glyphHeight =
            metrics.actualBoundingBoxAscent +
            metrics.actualBoundingBoxDescent

          const baselineOffset =
            cellSize / 2 +
            glyphHeight / 2 -
            metrics.actualBoundingBoxDescent

          hands.push({
            canvas,
            ctx: context,
            cells,
            cellList: [
              ...cells.values(),
            ],
            rows,
            columns,
            cellSize,
            baselineOffset,
            direction,
          })
        }

        const loadHand = (
          src,
          canvas,
          direction,
        ) => {
          if (!src) {
            return
          }

          const image =
            new Image()

          image.crossOrigin =
            'anonymous'

          image.onload = () => {
            setupHand(
              image,
              canvas,
              direction,
            )
          }

          image.src = src
        }

        loadHand(
          leftImage,
          leftCanvas,
          1,
        )

        loadHand(
          rightImage,
          rightCanvas,
          -1,
        )

        const pointer = {
          x: 0,
          y: 0,
        }

        const drift = {
          x: 0,
          y: 0,
        }

        const renderHand = (
          hand,
          now,
        ) => {
          const {
            ctx: context,
            cellList,
            cellSize: size,
            baselineOffset,
            columns: cols,
            rows,
          } = hand

          context.clearRect(
            0,
            0,
            cols * size,
            rows * size,
          )

          for (
            const cell of cellList
          ) {
            const x =
              cell.col * size

            const y =
              cell.row * size

            const highlighted =
              cell.highlightEndTime >
              now

            if (highlighted) {
              context.fillStyle =
                hoverColor

              context.fillRect(
                x,
                y,
                size,
                size,
              )
            }

            context.fillStyle =
              highlighted
                ? hoverCharColor
                : charColor

            context.fillText(
              cell.char,
              x + size / 2,
              y + baselineOffset,
            )
          }
        }

        const handleMouseMove = (
          event,
        ) => {
          const rect =
            root.getBoundingClientRect()

          const width =
            rect.width || 1

          const height =
            rect.height || 1

          pointer.x =
            (
              (event.clientX -
                rect.left) /
                width -
              0.5
            ) *
            parallaxStrength *
            2

          pointer.y =
            (
              (event.clientY -
                rect.top) /
                height -
              0.5
            ) *
            parallaxStrength *
            2

          for (
            const hand of hands
          ) {
            const canvasRect =
              hand.canvas.getBoundingClientRect()

            if (
              canvasRect.width === 0 ||
              canvasRect.height === 0
            ) {
              continue
            }

            const mouseCol =
              (
                (event.clientX -
                  canvasRect.left) /
                canvasRect.width
              ) *
              hand.columns

            const mouseRow =
              (
                (event.clientY -
                  canvasRect.top) /
                canvasRect.height
              ) *
              hand.rows

            let closest = null
            let closestDistance =
              Infinity

            for (
              const cell of hand.cellList
            ) {
              const dx =
                mouseCol -
                cell.col

              const dy =
                mouseRow -
                cell.row

              const distance =
                Math.sqrt(
                  dx * dx +
                    dy * dy,
                )

              if (
                distance <
                closestDistance
              ) {
                closestDistance =
                  distance

                closest = cell
              }
            }

            if (
              closest &&
              closestDistance <=
                hoverRadius
            ) {
              highlightCluster(
                hand.cells,
                closest,
              )
            }
          }
        }

        window.addEventListener(
          'mousemove',
          handleMouseMove,
        )

        /*
         * --------------------------------------------------
         * PARALLAX LOOP
         * --------------------------------------------------
         */

        let animationFrame = 0

        const frame = () => {
          const now =
            Date.now()

          hands.forEach(
            (hand) => {
              renderHand(
                hand,
                now,
              )
            },
          )

          drift.x +=
            (
              pointer.x -
              drift.x
            ) *
            PARALLAX_EASE

          drift.y +=
            (
              pointer.y -
              drift.y
            ) *
            PARALLAX_EASE

          leftWrap.style.transform =
            `translate(${drift.x}px, ${-drift.y}px)`

          rightWrap.style.transform =
            `translate(${-drift.x}px, ${-drift.y}px)`

          animationFrame =
            requestAnimationFrame(
              frame,
            )
        }

        frame()

        /*
         * --------------------------------------------------
         * SCROLL REVEAL
         * --------------------------------------------------
         */

        let hasPlayed = false

        const observer =
          new IntersectionObserver(
            (entries) => {
              const entry =
                entries[0]

              if (
                entry.isIntersecting &&
                !hasPlayed
              ) {
                hasPlayed = true

                animateIn()
              }

              if (
                !entry.isIntersecting &&
                hasPlayed
              ) {
                hasPlayed = false

                animateOut()
              }
            },
            {
              threshold: 0.15,
            },
          )

        observer.observe(root)

        /*
         * Small delayed check.
         *
         * This makes sure the animation is
         * visible even when the browser has
         * already placed the footer partly
         * inside the viewport.
         */
        const initialCheck =
          setTimeout(() => {
            const rect =
              root.getBoundingClientRect()

            const visible =
              rect.top <
                window.innerHeight * 0.85 &&
              rect.bottom > 0

            if (
              visible &&
              !hasPlayed
            ) {
              hasPlayed = true

              animateIn()
            }
          }, 250)

        return () => {
          clearTimeout(
            initialCheck,
          )

          cancelAnimationFrame(
            animationFrame,
          )

          observer.disconnect()

          window.removeEventListener(
            'mousemove',
            handleMouseMove,
          )
        }
      }, root)

    return () => {
      ctx.revert()
    }
  }, [
    asciiChars,
    background,
    charColor,
    cellSize,
    fontSize,
    hoverCharColor,
    hoverColor,
    hoverRadius,
    leftImage,
    parallaxStrength,
    rightImage,
  ])

  return (
    <footer
      ref={rootRef}
      className="
        relative
        min-h-[480px]
        w-full
        overflow-hidden
      "
      style={{
        backgroundColor:
          background,
        color: textColor,
      }}
    >
      {/* Background Glow */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.14),transparent_60%)]
        "
      />

      {/* Top Border */}
      <div
        className="
          absolute
          left-0
          right-0
          top-0
          h-px
          bg-white/10
        "
      />

      {/* ASCII Hands */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          flex
          items-center
          justify-between
        "
      >
        <div
          ref={leftWrapRef}
          className="
            relative
            w-[36%]
            min-w-[160px]
            will-change-transform
          "
        >
          <canvas
            ref={leftCanvasRef}
            className="
              block
              h-auto
              w-full
              opacity-70
            "
          />
        </div>

        <div
          ref={rightWrapRef}
          className="
            relative
            w-[36%]
            min-w-[160px]
            will-change-transform
          "
        >
          <canvas
            ref={rightCanvasRef}
            className="
              block
              h-auto
              w-full
              opacity-70
            "
          />
        </div>
      </div>

      {/* Center Content */}
      <div
        ref={contentRef}
        className="
          relative
          z-10
          flex
          min-h-[480px]
          flex-col
          items-center
          justify-center
          px-6
          pb-36
          text-center
        "
      >
        {/* Badge */}
        <div
          ref={badgeRef}
          className="
            mb-6
            inline-flex
            items-center
            gap-2
            rounded-full
            border
            border-white/10
            bg-white/[0.05]
            px-4
            py-2
            text-xs
            font-medium
            text-zinc-400
            backdrop-blur-xl
          "
        >
          <span
            className="
              size-1.5
              rounded-full
              bg-indigo-400
              shadow-[0_0_12px_rgba(129,140,248,0.8)]
            "
          />

          CampusHub

          <span className="text-zinc-600">
            •
          </span>

          Your campus, connected.
        </div>

        {/* Description */}
        <p
          ref={descriptionRef}
          className="
            max-w-xl
            text-sm
            leading-7
            text-zinc-400
            sm:text-base
          "
        >
          Connect with your campus,
          discover opportunities,
          and build your community
          in one place.
        </p>
      </div>

      {/* Huge Animated Text */}
      <div
        className="
          absolute
          bottom-0
          left-0
          right-0
          z-20
          flex
          items-end
          justify-center
          overflow-hidden
          px-3
        "
      >
        <h2
          ref={headingRef}
          className="
            overflow-hidden
            whitespace-nowrap
            font-heading
            font-bold
            leading-[0.8]
            tracking-[-0.075em]
            text-white
          "
          style={{
            fontSize:
              'clamp(4rem, 17vw, 13rem)',
          }}
        >
          {headingLines.map(
            (word, wordIndex) => (
              <span
                key={`${word}-${wordIndex}`}
              >
                {Array.from(
                  word,
                ).map(
                  (
                    character,
                    characterIndex,
                  ) => (
                    <span
                      key={
                        characterIndex
                      }
                      data-af-char
                      className="
                        inline-block
                        will-change-transform
                      "
                    >
                      {character ===
                      ' '
                        ? '\u00A0'
                        : character}
                    </span>
                  ),
                )}
              </span>
            ),
          )}
        </h2>
      </div>

      {/* Bottom Information */}
      <div
        className="
          absolute
          bottom-4
          left-0
          right-0
          z-30
          flex
          items-center
          justify-between
          px-5
          text-[10px]
          text-zinc-600
          sm:px-8
        "
      >
        <span>
          © {new Date().getFullYear()}
          {' '}CampusHub
        </span>

        <span>
          Your campus, connected.
        </span>
      </div>
    </footer>
  )
}

export default AnimatedFooter