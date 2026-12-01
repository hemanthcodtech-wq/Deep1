import { lazy, Suspense } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import MainLayout from '../layouts/MainLayout';
import PageLoader from '../components/common/PageLoader';
import PageTransition from '../components/animations/PageTransition';

const Home = lazy(() => import('../pages/Home'));
const Services = lazy(() => import('../pages/Services'));
const ServiceCategory = lazy(() => import('../pages/ServiceCategory'));
const ServiceDetails = lazy(() => import('../pages/ServiceDetails'));
const About = lazy(() => import('../pages/About'));
const Blog = lazy(() => import('../pages/Blog'));
const BlogDetails = lazy(() => import('../pages/BlogDetails'));
const Contact = lazy(() => import('../pages/Contact'));
const Enquiry = lazy(() => import('../pages/Enquiry'));
const PrivacyPolicy = lazy(() => import('../pages/PrivacyPolicy'));
const Terms = lazy(() => import('../pages/Terms'));
const NotFound = lazy(() => import('../pages/NotFound'));

export default function AppRoutes() {
  const location = useLocation();

  return (
    <MainLayout>
      <AnimatePresence mode="wait" initial={false}>
        <PageTransition key={location.pathname}>
          <Suspense fallback={<PageLoader />}>
            <Routes location={location}>
              <Route index element={<Home />} />
              <Route path="services" element={<Services />} />
              <Route
                path="services/residential"
                element={<ServiceCategory category="residential" />}
              />
              <Route
                path="services/commercial"
                element={<ServiceCategory category="commercial" />}
              />
              <Route
                path="services/industrial"
                element={<ServiceCategory category="industrial" />}
              />
              <Route
                path="services/healthcare"
                element={<ServiceCategory category="healthcare" />}
              />
              <Route path="services/:category/:slug" element={<ServiceDetails />} />
              <Route path="about-us" element={<About />} />
              <Route path="blog" element={<Blog />} />
              <Route path="blog/:slug" element={<BlogDetails />} />
              <Route path="contact-us" element={<Contact />} />
              <Route path="enquiry" element={<Enquiry />} />
              <Route path="privacy-policy" element={<PrivacyPolicy />} />
              <Route path="terms-and-conditions" element={<Terms />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </PageTransition>
      </AnimatePresence>
    </MainLayout>
  );
}
