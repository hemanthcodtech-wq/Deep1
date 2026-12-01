import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <AppRoutes />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4500,
              style: {
                borderRadius: '12px',
                background: '#082544',
                color: '#FFFFFF',
                fontSize: '14px',
              },
              success: {
                iconTheme: {
                  primary: '#48A923',
                  secondary: '#FFFFFF',
                },
              },
            }}
          />
        </BrowserRouter>
      </MotionConfig>
    </HelmetProvider>
  );
}
