
import React, { useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import SEO from '../components/common/SEO';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import VillaPageHeader from '@/components/villas/VillaPageHeader';
import VillaPageContent from '@/components/villas/VillaPageContent';
import LoadingSkeleton from '@/components/villas/LoadingSkeleton';
import { useVillaPageData } from '@/hooks/useVillaPageData';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { SitePlanVilla } from '@/hooks/useVillaPageData';
import { toVillaSlug, villaTypePath } from '@/utils/villaSlug';
import NotFound from './NotFound';

const SITE_URL = 'https://thermaprime.com.tr';

const scrollToVillaContent = () => {
  setTimeout(() => {
    const contentSection = document.getElementById('villa-content-section');
    if (contentSection) {
      const headerOffset = 100; // Keep the villa type selector visible
      const elementPosition = contentSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  }, 300);
};

const VillasPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { slug } = useParams<{ slug?: string }>();
  const queryParams = new URLSearchParams(location.search);
  const villaParam = queryParams.get('villa'); // legacy /villalar?villa=<id> links
  
  const {
    activeVilla,
    setActiveVilla,
    selectedVillaNumber,
    setSelectedVillaNumber,
    sitePlanVillas,
    villaTypes,
    villas,
    isLoading
  } = useVillaPageData();
  
  // Apply scroll animations - this will now show content immediately
  useScrollAnimation();
  
  // Scroll to top and trigger animations when the component mounts
  useEffect(() => {
    console.log('VillasPage mounted - scrolling to top');
    window.scrollTo(0, 0);
    
    // Trigger animations after a very short delay to ensure DOM is ready
    const animateElements = () => {
      console.log('Forcing animations on all elements');
      const elements = document.querySelectorAll('.animate-on-scroll');
      elements.forEach((element) => {
        element.classList.add('animate');
      });
    };
    
    // Run immediately with a minimal delay
    setTimeout(animateElements, 50);
  }, []);
  
  // Villa type addressed by /villalar/:slug
  const slugType = slug ? villaTypes.find(vt => toVillaSlug(vt.name) === slug) : undefined;

  // Legacy ?villa=<id> links: move to the villa type's own address
  useEffect(() => {
    if (!villaParam || isLoading) return;
    const type = villaTypes.find(vt => vt.id === villaParam);
    if (type) navigate(villaTypePath(type.name), { replace: true });
  }, [villaParam, isLoading, villaTypes, navigate]);

  // Opening /villalar/:slug directly selects that type and scrolls to it.
  // Tab clicks select the type first, so they don't trigger a second scroll here.
  useEffect(() => {
    if (isLoading || !slugType || slugType.id === activeVilla) return;
    setActiveVilla(slugType.id);
    scrollToVillaContent();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading, slugType?.id]);

  // Select a type, keep the address in sync (replace: no history entry, no scroll-to-top) and scroll to it
  const selectVillaType = (villaTypeId: string) => {
    setActiveVilla(villaTypeId);
    const type = villaTypes.find(vt => vt.id === villaTypeId);
    if (type) navigate(villaTypePath(type.name), { replace: true });
    scrollToVillaContent();
  };
  
  // Function to view villa details
  const viewVillaDetails = (villa: SitePlanVilla) => {
    setSelectedVillaNumber(null); // Close the villa info popup
    selectVillaType(villa.type);
  };

  // Render loading skeleton
  if (isLoading) {
    return <LoadingSkeleton />;
  }

  // Unknown villa type address
  if (slug && !slugType) {
    return <NotFound />;
  }

  const seo = slugType
    ? {
        title: `${slugType.name} Villaları | Therma Prime Yalova Termal`,
        description: `${slugType.description ? slugType.description.trim() + ' ' : ''}Therma Prime ${slugType.name} villa tipinin fotoğrafları, oda sayıları ve özellikleri. Yalova Termal'de özel havuzlu, termal sulu müstakil villalar.`,
        canonical: `${SITE_URL}${villaTypePath(slugType.name)}`,
        keywords: `${slugType.name}, Therma Prime ${slugType.name}, Yalova Termal villa, termal sulu villa, özel havuzlu villa`,
      }
    : {
        title: "Lüks Villalar | Therma Prime Yalova Termal Müstakil Villalar",
        description: "Therma Prime'ın 44 özel lüks müstakil villası. Özel havuzlu, geniş bahçeli ve şifalı termal su altyapısına sahip villa tiplerimizi keşfedin.",
        canonical: `${SITE_URL}/villalar`,
        keywords: "Yalova lüks villa, Termal satılık villa, Therma Prime villa tipleri, müstakil havuzlu villa, termal villa fiyatları",
      };
  
  return (
    <>
      <SEO 
        title={seo.title}
        description={seo.description}
        canonical={seo.canonical}
        keywords={seo.keywords}
      />
      <Navbar />
      <VillaPageHeader
        villaTypeName={slugType?.name}
        villaTypeDescription={slugType?.description || undefined}
      />
      <VillaPageContent 
        villaTypes={villaTypes}
        activeVilla={activeVilla}
        onSelectVilla={selectVillaType}
        selectedVillaNumber={selectedVillaNumber}
        setSelectedVillaNumber={setSelectedVillaNumber}
        sitePlanVillas={sitePlanVillas}
        villas={villas}
        onViewVillaDetails={viewVillaDetails}
      />
      <Footer />
    </>
  );
};

export default VillasPage;
