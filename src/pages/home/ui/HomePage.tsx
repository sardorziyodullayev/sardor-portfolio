import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Navbar }  from '@widgets/navbar/ui/Navbar';
import { Hero }    from '@widgets/hero/ui/Hero';
import { Footer }  from '@widgets/footer/ui/Footer';

// Lazy-load below-fold sections to protect initial bundle
const About    = lazy(() => import('@widgets/about/ui/About').then((m)    => ({ default: m.About    })));
const Projects = lazy(() => import('@widgets/projects/ui/Projects').then((m) => ({ default: m.Projects })));
const Skills   = lazy(() => import('@widgets/skills/ui/Skills').then((m)   => ({ default: m.Skills   })));
const Contact  = lazy(() => import('@widgets/contact/ui/Contact').then((m)  => ({ default: m.Contact  })));
const ParticleField = lazy(() =>
  import('@widgets/hero/ui/ParticleField').then((m) => ({ default: m.ParticleField }))
);

// Minimal section fallback — matches dark bg, no layout shift
function SectionFallback() {
  return (
    <div style={{
      minHeight: '50vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <motion.div
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          width: '40px',
          height: '2px',
          background: 'var(--color-accent)',
          borderRadius: '999px',
        }}
      />
    </div>
  );
}

export function HomePage() {
  return (
    <>
      {/* Global ParticleField — fixed background across all sections */}
      <Suspense fallback={null}>
        <ParticleField />
      </Suspense>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        style={{ position: 'relative', zIndex: 1 }}
      >
        <Navbar />
        <main>
          <Hero />

          <Suspense fallback={<SectionFallback />}>
            <About />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <Projects />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <Skills />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <Contact />
          </Suspense>
        </main>
        <Footer />
      </motion.div>
    </>
  );
}
