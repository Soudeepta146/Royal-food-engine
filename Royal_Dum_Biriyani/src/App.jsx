import { useApp } from './context/AppContext';
import { Toaster } from 'react-hot-toast';

// Components
import { Navbar } from './components/Navbar';
import { CartSidebar } from './components/CartSidebar';
import { SettingsPanel } from './components/SettingsPanel';

// Sections
import { Hero } from './sections/Hero';
import { Features } from './sections/Features';
import { About } from './sections/About';
import { Stats } from './sections/Stats';
import { Menu } from './sections/Menu';
import { Testimonials } from './sections/Testimonials'; // Make sure this matches the file name
import { Reservation } from './sections/Reservation';
import { BannerCTA } from './sections/BannerCTA';
import { Locations } from './sections/Locations';
import { Contact } from './sections/Contact';
import { Gallery } from './sections/Gallery'; // Add this import

function App() {
  const { data,lang } = useApp();

  if (!data) return null;

  return (
    <div className="bg-[#FDF8F1] dark:bg-zinc-950 min-h-screen transition-colors duration-500 selection:bg-[#B47B25] selection:text-white">
      {/* <Toaster position="bottom-center" /> */}
      <Toaster 
        position="bottom-center" 
        reverseOrder={false}
        containerStyle={{ bottom: 40 }}
        toastOptions={{
          duration: 2000, // Notification stays for 2 seconds
        }}
      />
      <Navbar />
      <CartSidebar />
      <SettingsPanel />

      <main>
        <Hero />
        <Features />
        <About />
        <Stats />
        <Menu />
        <Gallery /> 
        <Testimonials />
        <Reservation />
        <BannerCTA />
        <Locations />
        <Contact />
      </main>

      <footer className="py-12 bg-[#2A1A0A] text-white/30 text-center text-sm">
        <p>© 2024 {data.brand.name[lang]} {data.brand.subName[lang]}. Crafted for Royalty.</p>
      </footer>
    </div>
  );
}

export default App;


