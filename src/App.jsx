import { lazy, Suspense, useCallback, useMemo, useState } from "react";
import About from "./components/About";
import AdditionalServices from "./components/AdditionalServices";
import Background from "./components/Background";
import Contact from "./components/Contact";
import Cursor from "./components/Cursor";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Packages from "./components/Packages";
import PersonalBrand from "./components/PersonalBrand";
import Process from "./components/Process";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Showreel from "./components/Showreel";
import Skills from "./components/Skills";
import Snowfall from "./components/Snowfall";
import TechMarquee from "./components/TechMarquee";
import { OrderContext } from "./context/order";

const OrderModal = lazy(() => import("./components/OrderModal"));

function OrderProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [activated, setActivated] = useState(false);

  const openOrder = useCallback((pkgId = null) => {
    setActivated(true);
    setSelectedPackage(pkgId);
    setIsOpen(true);
  }, []);

  const closeOrder = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, selectedPackage, openOrder, closeOrder }),
    [isOpen, selectedPackage, openOrder, closeOrder]
  );

  return (
    <OrderContext.Provider value={value}>
      {children}
      {activated && (
        <Suspense fallback={null}>
          <OrderModal />
        </Suspense>
      )}
    </OrderContext.Provider>
  );
}

export default function App() {
  return (
    <OrderProvider>
      <div className="grain relative min-h-screen overflow-x-clip bg-cream text-espresso">
        <Background />
        <Cursor />
        <Snowfall />
        <Header />
        <main className="relative z-10">
          <Hero />
          <TechMarquee />
          <About />
          <Skills />
          <Projects />
          <Showreel />
          <Services />
          <Packages />
          <AdditionalServices />
          <Process />
          <Faq />
          <PersonalBrand />
          <Contact />
        </main>
        <Footer />
      </div>
    </OrderProvider>
  );
}
