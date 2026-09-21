import { motion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

const createContainer = (stagger, delay) => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: stagger,
      delayChildren: delay,
    },
  },
})

const item = {
  hidden: {
    y: '110%',
  },
  show: {
    y: '0%',
    transition: {
      duration: 0.6,
      ease: EASE,
    },
  },
}

function TextAnimation({
  children,
  delay = 0,
  divideBy = 'word',
  className = '',
}) {
  if (
    typeof children !== 'string' &&
    typeof children !== 'number' &&
    typeof children !== 'boolean'
  ) {
    return <>{children}</>
  }

  const text = String(children)

  const parts =
    divideBy === 'letter'
      ? text.split('')
      : text.split(' ')

  const stagger =
    divideBy === 'letter'
      ? 0.02
      : 0.05

  return (
    <motion.span
      variants={createContainer(
        stagger,
        delay,
      )}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        amount: 0.8,
      }}
      className={className}
      style={{
        display: 'inline-block',
      }}
    >
      {parts.map((part, index) => (
        <span
          key={`${part}-${index}`}
          className="relative inline-block overflow-hidden"
          style={{
            verticalAlign: 'top',
          }}
        >
          <motion.span
            variants={item}
            className="inline-block will-change-transform"
          >
            {divideBy === 'letter'
              ? part === ' '
                ? '\u00A0'
                : part
              : `${part}\u00A0`}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}

export default TextAnimation