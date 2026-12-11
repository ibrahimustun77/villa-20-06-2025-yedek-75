
import React from 'react';
import { resizedImage, resizedSrcSet, fallbackToOriginal } from '@/utils/imageUrl';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

interface VillaPageHeaderProps {
  /** Set on /villalar/:slug pages: the heading names that villa type */
  villaTypeName?: string;
  villaTypeDescription?: string;
}

const VillaPageHeader: React.FC<VillaPageHeaderProps> = ({ villaTypeName, villaTypeDescription }) => {
  const { data: sliderImages = [], isPending } = useQuery({
    queryKey: ['slider-images', 'villas'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('slider_images')
        .select('*')
        .eq('page_type', 'villas')
        .eq('is_active', true)
        .order('order_index');
      
      if (error) throw error;
      return data;
    },
    staleTime: 1000 * 60 * 10, // 10 minutes cache
  });

  // While the slider query loads show no image, so the fallback doesn't flash before the real one
  const heroImage = isPending ? undefined : sliderImages.length > 0 
    ? sliderImages[0].image_url 
    : "/images/therma-prime-villa-cephe-1600.webp";

  const heroTitle = sliderImages.length > 0 && sliderImages[0].title
    ? sliderImages[0].title
    : "Therma Prime Villalar";

  const defaultDescription = sliderImages.length > 0 && sliderImages[0].description
    ? sliderImages[0].description
    : "Farklı ihtiyaçlara ve zevklere hitap eden, termal su kaynaklarına yakın lüks villalarımızı keşfedin.";
  const heroDescription = villaTypeName && villaTypeDescription ? villaTypeDescription : defaultDescription;

  return (
    <div className="relative pt-20">
      <div className="h-[60vh] relative overflow-hidden bg-gray-800">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        {heroImage && <img 
          src={resizedImage(heroImage, 1920)} 
          srcSet={resizedSrcSet(heroImage, [800, 1280, 1920])}
          sizes="100vw"
          onError={fallbackToOriginal(heroImage)}
          alt="Therma Prime Villalar" 
          className="absolute inset-0 h-full w-full object-cover" 
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />}
        <div className="container-custom relative z-20 h-full flex flex-col justify-center text-white">
          <div className="max-w-3xl">
            <div className="inline-block px-3 py-1 mb-6 border border-white/30 rounded-full bg-white/10 backdrop-blur-sm animate-fade-in">
              <span className="text-sm font-medium">Villalar</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in">
              {villaTypeName ? (
                <>
                  Therma Prime <span className="text-therma">{villaTypeName}</span>
                </>
              ) : heroTitle.includes('Therma Prime') ? (
                <>
                  Therma Prime <span className="text-therma">Villalar</span>
                </>
              ) : (
                heroTitle
              )}
            </h1>
            <p className="text-lg md:text-xl opacity-90 animate-fade-in" style={{
              animationDelay: '200ms'
            }}>
              {heroDescription}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VillaPageHeader;
