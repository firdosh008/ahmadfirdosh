import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { SectionHeading } from '~/components/section-heading';
import { motion } from 'framer-motion';
import { fadeUp, revealViewport, staggerChildren } from '~/utils/motion';
import styles from './skills.module.css';

const SKILL_GROUPS = [
  {
    title: 'AI & Multi-Agent Systems',
    items: [
      'MCP (Model Context Protocol)',
      'Agent Skills',
      'RAG Pipelines',
      'LangGraph',
      'CrewAI',
      'Gemini Decisions',
      'Anthropic Claude',
      'MLflow',
      'Multi-Agent Orchestration',
    ],
  },
  {
    title: 'Data & Backend Engineering',
    items: [
      'Python',
      'FastAPI',
      'DuckDB',
      'Parquet',
      'Silver/Gold Lakehouse',
      'Node.js',
      'REST APIs',
      'PostgreSQL',
    ],
  },
  {
    title: 'Frontend & Browser Automation',
    items: [
      'TypeScript',
      'React',
      'Next.js',
      'Playwright',
      'Interactive Dashboards',
      'Tailwind CSS',
      'Auth & RBAC',
    ],
  },
  {
    title: 'AWS & Cloud Infrastructure',
    items: [
      'AWS S3',
      'DynamoDB',
      'Lambda',
      'API Gateway',
      'Fargate',
      'Cloudflare Pages',
      'Serverless Caching',
    ],
  },
];

export function Skills({ id }) {
  return (
    <Section as="section" id={id} className={styles.skills}>
      <SectionHeading eyebrow="Skills">
        Production stack across AI, data, and cloud
      </SectionHeading>

      <motion.div
        className={styles.grid}
        initial="hidden"
        whileInView="visible"
        viewport={revealViewport}
        variants={staggerChildren}
      >
        {SKILL_GROUPS.map((group, index) => (
          <motion.div className={styles.card} variants={fadeUp} key={group.title}>
            <span className={styles.index}>{`0${index + 1}`}</span>
            <Heading level={4} as="h3" className={styles.cardTitle}>
              {group.title}
            </Heading>
            <ul className={styles.tags}>
              {group.items.map(skill => (
                <li className={styles.tag} key={skill}>
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
