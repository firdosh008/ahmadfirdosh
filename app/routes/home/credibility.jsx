import { Text } from '~/components/text';
import { motion } from 'framer-motion';
import { fadeUp, staggerChildren } from '~/utils/motion';
import styles from './credibility.module.css';

// Production metrics and engineering proof strip rendered inside the client band.
const CREDENTIALS = [
  { value: '92%', label: 'AWS cost cut' },
  { value: '7x–11x', label: 'faster queries & eval' },
  { value: '$0.015', label: 'median query cost' },
  { value: '100K+', label: 'daily records pipelined' },
  { value: '370+ PRs', label: 'zero regressions' },
];

/**
 * Rendered inside the client band rather than as a section of its own. The gap
 * between the fold and the achievements grid is the corridor the hero's cards
 * fly down — anything parked in it spends the whole approach underneath a
 * moving card. The band is already in that corridor and already reads through
 * the flight, so the strip rides along with it.
 *
 * Inherits the band's reveal: no `whileInView` here, or the two would fight
 * over which one is in the viewport.
 */
export const Credibility = () => (
  <motion.ul className={styles.list} variants={staggerChildren}>
    {CREDENTIALS.map(item => (
      <motion.li className={styles.item} variants={fadeUp} key={item.value}>
        <Text as="span" className={styles.value}>
          {item.value}
        </Text>
        <Text as="span" size="s" className={styles.label}>
          {item.label}
        </Text>
      </motion.li>
    ))}
  </motion.ul>
);
