import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'

function GlassDock({
  items = [],
  className = '',
}) {
  const [hoveredIndex, setHoveredIndex] =
    useState(null)

  const [direction, setDirection] =
    useState(0)

  const iconRefs = useRef([])

  const handleMouseEnter = (index) => {
    if (
      hoveredIndex !== null &&
      index !== hoveredIndex
    ) {
      setDirection(
        index > hoveredIndex ? 1 : -1,
      )
    }

    setHoveredIndex(index)

    const icon = iconRefs.current[index]

    if (!icon) return

    gsap.killTweensOf(icon)

    gsap.fromTo(
      icon,
      {
        scale: 0.85,
        rotate: -8,
      },
      {
        scale: 1.15,
        rotate: 0,
        duration: 0.55,
        ease: 'elastic.out(1, 0.55)',
      },
    )
  }

  const handleClick = (item) => {
    if (item.onClick) {
      item.onClick()
      return
    }

    if (item.href) {
      window.location.href = item.href
    }
  }

  return (
    <div
      className={`relative w-max ${className}`}
      onMouseLeave={() => {
        setHoveredIndex(null)
        setDirection(0)
      }}
    >
      {/* Glass Dock */}
      <div
        className="
          relative
          flex
          items-center
          justify-center
          gap-2.5
          rounded-2xl
          border
          border-white/10
          bg-white/[0.06]
          px-3
          py-2.5
          shadow-2xl
          shadow-black/30
          backdrop-blur-2xl
        "
      >
        {items.map((item, index) => {
          const Icon = item.icon

          const isHovered =
            hoveredIndex === index

          return (
            <button
              key={item.title}
              type="button"
              onClick={() =>
                handleClick(item)
              }
              onMouseEnter={() =>
                handleMouseEnter(index)
              }
              aria-label={item.title}
              className="
                group
                relative
                flex
                h-10
                w-12
                items-center
                justify-center
                rounded-xl
                outline-none
              "
            >
              {/* Hover Background */}
              <motion.span
                className="
                  absolute
                  inset-0
                  rounded-xl
                  bg-white/10
                "
                initial={false}
                animate={{
                  opacity: isHovered ? 1 : 0,
                  scale: isHovered ? 1 : 0.75,
                }}
                transition={{
                  duration: 0.25,
                  ease: 'easeOut',
                }}
              />

              {/* Icon */}
              <motion.span
                ref={(element) => {
                  iconRefs.current[index] =
                    element
                }}
                className="relative z-10"
                animate={{
                  y: isHovered ? -3 : 0,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 350,
                  damping: 18,
                }}
              >
                <Icon
                  size={20}
                  strokeWidth={1.8}
                  className={`
                    transition-colors
                    duration-200
                    ${
                      isHovered
                        ? 'text-white'
                        : 'text-zinc-400'
                    }
                  `}
                />
              </motion.span>

              {/* Icon Glow */}
              <motion.span
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  rounded-xl
                "
                initial={false}
                animate={{
                  boxShadow: isHovered
                    ? '0 0 20px rgba(129, 140, 248, 0.18)'
                    : '0 0 0px rgba(129, 140, 248, 0)',
                }}
                transition={{
                  duration: 0.3,
                }}
              />
            </button>
          )
        })}
      </div>

      {/* Tooltip Below Dock */}
      <AnimatePresence>
        {hoveredIndex !== null &&
          items[hoveredIndex] && (
            <motion.div
              key={hoveredIndex}
              initial={{
                opacity: 0,
                scale: 0.92,
                y: -8,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.92,
                y: -8,
              }}
              transition={{
                type: 'spring',
                stiffness: 180,
                damping: 18,
              }}
              className="
                pointer-events-none
                absolute
                left-1/2
                top-full
                z-50
                mt-3
                -translate-x-1/2
              "
            >
              <div
                className="
                  relative
                  flex
                  min-w-[100px]
                  items-center
                  justify-center
                  rounded-lg
                  border
                  border-white/10
                  bg-zinc-950
                  px-5
                  py-2
                  text-white
                  shadow-xl
                  backdrop-blur-xl
                "
              >
                {/* Animated Text */}
                <div
                  className="
                    relative
                    flex
                    h-4
                    w-full
                    items-center
                    justify-center
                    overflow-hidden
                  "
                >
                  <AnimatePresence
                    mode="popLayout"
                    custom={direction}
                  >
                    <motion.span
                      key={
                        items[hoveredIndex].title
                      }
                      custom={direction}
                      initial={{
                        x:
                          direction > 0
                            ? 35
                            : -35,
                        opacity: 0,
                        filter:
                          'blur(6px)',
                      }}
                      animate={{
                        x: 0,
                        opacity: 1,
                        filter:
                          'blur(0px)',
                      }}
                      exit={{
                        x:
                          direction > 0
                            ? -35
                            : 35,
                        opacity: 0,
                        filter:
                          'blur(6px)',
                      }}
                      transition={{
                        duration: 0.3,
                        ease: 'easeOut',
                      }}
                      className="
                        whitespace-nowrap
                        text-[13px]
                        font-medium
                        tracking-wide
                      "
                    >
                      {
                        items[hoveredIndex]
                          .title
                      }
                    </motion.span>
                  </AnimatePresence>
                </div>

                {/* Tooltip Arrow */}
                <span
                  className="
                    absolute
                    bottom-full
                    left-1/2
                    -translate-x-1/2
                    border-x-4
                    border-b-4
                    border-x-transparent
                    border-b-zinc-950
                  "
                />
              </div>
            </motion.div>
          )}
      </AnimatePresence>
    </div>
  )
}

export default GlassDock