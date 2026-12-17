/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PillarsPage } from './pages/PillarsPage';
import { ProgrammesPage } from './pages/ProgrammesPage';
import { ApproachPage } from './pages/ApproachPage';
import { ImpactPage } from './pages/ImpactPage';
import { EventsPage } from './pages/EventsPage';
import { GalleryPage } from './pages/GalleryPage';
import { VideosPage } from './pages/VideosPage';
import { AdminPage } from './pages/AdminPage';
import { ContactPage } from './pages/ContactPage';
import { JoinPage } from './pages/JoinPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PageId, ROUTES, resolvePageFromPath } from './types/navigation';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId | null>(() =>
    resolvePageFromPath(window.location.pathname)
  );

  const navigate = useCallback((page: PageId) => {
    const target = ROUTES[page];
    if (!target) return;
    if (window.location.pathname !== target.path) {
      window.history.pushState({ page }, '', target.path);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(resolvePageFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (!currentPage) {
      document.title = 'Page Not Found | EM Mentorship';
      const descTag = document.querySelector('meta[name="description"]');
      if (descTag) descTag.setAttribute('content', 'The requested page could not be found. Return to the EM Mentorship homepage or contact our team.');
      const robotsTag = document.querySelector('meta[name="robots"]');
      if (robotsTag) robotsTag.setAttribute('content', 'noindex, follow');
      return;
    }

    const meta = ROUTES[currentPage];
    document.title = meta.title;
    if (currentPage === 'admin') {
      const robotsTag = document.querySelector('meta[name="robots"]');
      if (robotsTag) robotsTag.setAttribute('content', 'noindex, nofollow');
    }
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
    const robotsTag = document.querySelector('meta[name="robots"]');
    if (robotsTag) robotsTag.setAttribute('content', 'index, follow, max-image-preview:large');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', meta.title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', meta.description);
    }
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) {
      twitterTitle.setAttribute('content', meta.title);
    }
    const twitterDesc = document.querySelector('meta[name="twitter:description"]');
    if (twitterDesc) {
      twitterDesc.setAttribute('content', meta.description);
    }
    const canonicalUrl = new URL(meta.path, window.location.origin).toString();
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
    let ogUrl = document.querySelector('meta[property="og:url"]') as HTMLMetaElement | null;
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'about':
        return <AboutPage onNavigate={navigate} />;
      case 'pillars':
        return <PillarsPage onNavigate={navigate} />;
      case 'programmes':
        return <ProgrammesPage onNavigate={navigate} />;
      case 'approach':
        return <ApproachPage onNavigate={navigate} />;
      case 'impact':
        return <ImpactPage onNavigate={navigate} />;
      case 'events':
        return <EventsPage onNavigate={navigate} />;
      case 'gallery':
        return <GalleryPage onNavigate={navigate} />;
      case 'videos':
        return <VideosPage onNavigate={navigate} />;
      case 'admin':
        return <AdminPage />;
      case 'contact':
        return <ContactPage onNavigate={navigate} />;
      case 'join':
        return <JoinPage onNavigate={navigate} />;
      default:
        return <NotFoundPage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B192C]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0B192C] focus:text-white focus:rounded-md focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      {currentPage !== 'admin' && <Header currentPage={currentPage} onNavigate={navigate} />}

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      {currentPage !== 'admin' && <Footer onNavigate={navigate} />}
    </div>
  );
}
