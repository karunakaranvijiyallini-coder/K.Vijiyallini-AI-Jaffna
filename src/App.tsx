/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AppointmentPage } from './components/AppointmentPage';
import { ClinicFooter } from './components/ClinicFooter';
import { ClinicHeader } from './components/ClinicHeader';
import { DoctorsPage } from './components/DoctorsPage';
import { HomePage } from './components/HomePage';
import type { PageRoute } from './data/clinicData';

function getPageFromHash(): PageRoute {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'doctors') return 'doctors';
  if (hash === 'appointment') return 'appointment';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    getPageFromHash()
  );
  const [preselectedDoctor, setPreselectedDoctor] = useState('');

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#contact') return;
      setCurrentPage(getPageFromHash());
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    if (page !== 'appointment') {
      setPreselectedDoctor('');
    }
    window.history.replaceState(null, '', `#${page}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookDoctor = (doctorName: string) => {
    setPreselectedDoctor(doctorName);
    setCurrentPage('appointment');
    window.history.replaceState(null, '', '#appointment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactClick = () => {
    const footer = document.getElementById('contact');
    if (footer) {
      footer.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex min-h-dvh flex-col text-slate-900">
      <ClinicHeader
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onContactClick={handleContactClick}
      />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'doctors' && (
          <DoctorsPage onBookDoctor={handleBookDoctor} />
        )}
        {currentPage === 'appointment' && (
          <AppointmentPage preselectedDoctor={preselectedDoctor} />
        )}
      </main>

      <ClinicFooter onNavigate={handleNavigate} />
    </div>
  );
}
