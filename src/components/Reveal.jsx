import { motion } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1]

/**
 * Word-by-word mask reveal for section headings: each word slides up from
 * behind a clipped line. Bottom padding keeps descenders (g, y, p) from being
 * shaved off by the mask; the gap between words is a margin, not a space
 * character, so long headings still wrap normally.
 */
export default function Reveal({ text, className = '', as: Tag = 'h2', delay = 0, stagger = 0.045 }) {
  const words = text.split(' ')

  return (
    <Tag className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden pb-[0.14em] align-bottom"
          style={{ marginRight: index < words.length - 1 ? '0.26em' : 0 }}
        >
          <motion.span
            initial={{ y: '108%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '0px 0px -12% 0px' }}
            transition={{ duration: 0.75, delay: delay + index * stagger, ease }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
