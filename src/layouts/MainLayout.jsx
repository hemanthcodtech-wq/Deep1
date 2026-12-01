import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import FloatingContact from '../components/common/FloatingContact';
import MobileActionBar from '../components/common/MobileActionBar';
import ScrollToTop from '../components/common/ScrollToTop';
import CustomCursor from '../components/common/CustomCursor';
import SmoothScroll from '../components/animations/SmoothScroll';
import ScrollProgressBar from '../components/animations/ScrollProgressBar';
import RouteProgressBar from '../components/animations/RouteProgressBar';
import SplashScreen from '../components/common/SplashScreen';

export default function MainLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#142438] pb-[64px] md:pb-0">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <RouteProgressBar />
      <ScrollProgressBar />
      <SplashScreen />
      <SmoothScroll />
      <CustomCursor />
      <ScrollToTop />

      <Navbar />

      <main id="main-content" className="flex-1 overflow-x-clip">
        {children}
      </main>

      <Footer />
      <FloatingContact />
      <MobileActionBar />
    </div>
  );
}
