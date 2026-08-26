import LandingPage from './pages/landingPage';
import TargetCursor from '../@/components/TargetCursor';
import { useTheme } from './theme/themeContext';

function AppContent() {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <>
      <TargetCursor 
        spinDuration={2}        
        hideDefaultCursor        
        parallaxOn  
        hoverDuration={0.25}  
        // Automatically switches between sharp dark slate and white based on your theme
        cursorColor={isLight ? "#0f172a" : "#ffffff"}  
        cursorColorOnTarget="#B497CF"
      />
      
      <LandingPage />
    </>
  );
}

export default function App() {
  return (
    <AppContent />
  );
}