import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { QuoteBanner } from './components/QuoteBanner';
import { Hero } from './components/Hero';
import { AvailabilityCalendar } from './components/AvailabilityCalendar';
import { Agreement } from './components/Agreement';
import { Acknowledgement } from './components/Acknowledgement';
import { Confirmation } from './components/Confirmation';
import { NotAvailableModal } from './components/NotAvailableModal';
import { Footer } from './components/Footer';
import { sendAcceptanceNotification } from './utils/notify';

export function App() {
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const hasNotifiedRef = useRef(false);

  const handleAcknowledge = () => {
    if (!hasNotifiedRef.current) {
      hasNotifiedRef.current = true;
      void sendAcceptanceNotification();
    }
    setIsConfirmed(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReturnToPortal = () => {
    setIsConfirmed(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-slate-900 overflow-x-clip">
      <QuoteBanner />
      <Navbar isConfirmed={isConfirmed} onReturnToPortal={handleReturnToPortal} />

      <main className="flex flex-1 flex-col">
        <AnimatePresence mode="wait">
          {isConfirmed ? (
            <motion.div
              key="confirmation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex flex-1 flex-col"
            >
              <Confirmation onReturnToPortal={handleReturnToPortal} />
            </motion.div>
          ) : (
            <motion.div
              key="portal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <Hero />
              <AvailabilityCalendar />
              <Agreement />
              <Acknowledgement
                onAcknowledge={handleAcknowledge}
                onNotAvailable={() => setIsModalOpen(true)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />

      <NotAvailableModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}

export default App;
