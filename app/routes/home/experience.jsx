import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { SectionHeading } from '~/components/section-heading';
import { Text } from '~/components/text';
import { motion } from 'framer-motion';
import { fadeUp, revealViewport, staggerChildren } from '~/utils/motion';
import styles from './experience.module.css';

const EXPERIENCE = [
  {
    id: 'independent-ai-consultant',
    role: 'Independent AI Consultant',
    headerLine:
      'Independent AI Consultant | Remote (Enterprise Operations Client) | May 2026 - Present',
    company: 'Remote (Enterprise Operations Client)',
    period: 'May 2026 – Present',
    current: true,
    bullets: [
      {
        lead: 'Operational AI Chatbot (MCP tool-calling, Gemini Decisions fast-path, code-built metric routing):',
        detail:
          'cut decide prompts from 11.3k to 7.5k tokens, eliminated 137k+ redundant context tokens, achieved $0.015 median query cost across a 48-prompt benchmark (21% at $0.00 LLM cost in 1.5–2.8s), and sped up DuckDB queries 7x (2.6s to 0.37s).',
      },
      {
        lead: '5-min Live Operational Analytics Dashboard & Interactive Artifact Panel:',
        detail:
          'built filters, stacked charts, and CSV/PDF export on DuckDB/Parquet Silver/Gold layers, speeding up multi-site compliance evaluation 11x (18.0s to 1.6s).',
      },
      {
        lead: 'AWS Serverless Pipeline (S3, DynamoDB, Lambda):',
        detail:
          'transformed 100K+ daily records; retired idle schedulers/GSIs and added write/config caching, slashing daily AWS spend by 92% ($11.27 to $0.86/day; Lambda -95%, DynamoDB -97%).',
      },
      {
        lead: 'Engineering Handoffs & Mentoring:',
        detail:
          'led client architecture handoffs and 370+ PR merges mentoring internal developers with zero regressions.',
      },
    ],
  },
  {
    id: 'mercemur-technologies',
    role: 'AI & Full-Stack Engineer',
    headerLine: 'Mercemur Technologies | Apr 2025 – Jan 2026',
    company: 'Mercemur Technologies',
    period: 'Apr 2025 – Jan 2026',
    current: false,
    bullets: [
      {
        lead: 'Multi-Agent FastAPI Platform:',
        detail:
          'built a multi-agent FastAPI backend and visual flow-based React interface powering dynamic LLM workflow orchestration, vector databases, and tool integrations across client deployments.',
      },
      {
        lead: 'MLflow Observability:',
        detail:
          'implemented MLflow observability for end-to-end experiment tracking, latency/cost telemetry, and performance monitoring across production AI agents.',
      },
      {
        lead: '5–7 Min RFP Automation:',
        detail:
          'architected an agentic RFP automation system using specialized AI agents, reducing end-to-end proposal generation to 5–7 minutes with higher bid consistency and accuracy.',
      },
    ],
  },
  {
    id: 'one-for-life',
    role: 'Associate Software Engineer',
    headerLine: 'One-For-Life | Remote | Sep 2023 – Mar 2025',
    company: 'One-For-Life · Remote',
    period: 'Sep 2023 – Mar 2025',
    current: false,
    bullets: [
      {
        lead: 'End-to-End Full-Stack Web Apps:',
        detail:
          'built and shipped full-stack web applications using React, Next.js, and TypeScript across e-learning and financial services products (21+ production screens).',
      },
      {
        lead: 'Node/REST APIs, Auth & DB Integration:',
        detail:
          'developed Node.js and REST API services with authentication flows, role-based access, payments, and database integration for seamless onboarding and course workflows.',
      },
      {
        lead: 'Cross-Functional Agile Delivery:',
        detail:
          'collaborated with an 8-member cross-functional team to deliver responsive interfaces, clean API contracts, and reliable production releases.',
      },
    ],
  },
];

export function Experience({ id }) {
  return (
    <Section as="section" id={id} className={styles.experience}>
      <SectionHeading eyebrow="Experience">
        Production systems shipped end to end
      </SectionHeading>

      <motion.div
        className={styles.list}
        initial="hidden"
        whileInView="visible"
        viewport={revealViewport}
        variants={staggerChildren}
      >
        {EXPERIENCE.map(entry => (
          <motion.article
            className={styles.card}
            data-current={entry.current || undefined}
            variants={fadeUp}
            key={entry.id}
          >
            <div className={styles.meta}>
              <Text as="span" className={styles.period}>
                {entry.period}
              </Text>
              <Text as="span" size="s" className={styles.company}>
                {entry.company}
              </Text>
            </div>

            <div className={styles.body}>
              <Heading level={4} as="h3" className={styles.roleTitle}>
                {entry.role}
              </Heading>
              <Text as="p" size="s" className={styles.headerLine}>
                {entry.headerLine}
              </Text>
              <ul className={styles.bullets}>
                {entry.bullets.map(bullet => (
                  <li className={styles.bullet} key={bullet.lead}>
                    <Text as="span" size="m">
                      <strong className={styles.lead}>{bullet.lead}</strong>{' '}
                      {bullet.detail}
                    </Text>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}
