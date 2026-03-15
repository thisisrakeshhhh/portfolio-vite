import { motion } from 'framer-motion';
import HeroCard from '../cards/HeroCard';
import AboutCard from '../cards/AboutCard';
import StacksCard from '../cards/StacksCard';
import ProjectsCard from '../cards/ProjectsCard';
import SocialsCard from '../cards/SocialsCard';
import GitHubCard from '../cards/GitHubCard';
import ContactCard from '../cards/ContactCard';
import QuoteCard from '../cards/QuoteCard';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.1 },
  },
};

export default function BentoGrid() {
  return (
    <motion.div
      className="bento-grid"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <HeroCard />
      <AboutCard />

      <StacksCard />
      <ProjectsCard />

      <SocialsCard />
      <GitHubCard />
      <ContactCard />

      <QuoteCard />
    </motion.div>
  );
}
