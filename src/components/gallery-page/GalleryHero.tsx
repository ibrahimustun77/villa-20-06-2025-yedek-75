
import React from 'react';
import { resizedImage, resizedSrcSet, fallbackToOriginal } from '@/utils/imageUrl';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

const GalleryHero: React.FC = () => {
  const { data: sliderImages = [], isPending } = useQuery({
    queryKey: ['gallery-slider-images'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('slider_images')
        .select('*')
        .eq('page_type', 'gallery')
        .eq('is_active', true)
        .order('order_index');
      
      if (error) throw error;
      return data;
    }
  });

  // While the slider query loads show no image, so the fallback doesn't flash before the real one
  const heroImage = isPending ? undefined : sliderImages.length > 0 
    ? sliderImages[0].image_url 
    : "/images/therma-prime-proje-havadan-1600.webp";

  const heroTitle = sliderImages.length > 0 && sliderImages[0].title
    ? sliderImages[0].title
    : "Therma Prime Galeri";

  const heroDescription = sliderImages.length > 0 && sliderImages[0].description
    ? sliderImages[0].description
    : "Doğanın içinde, termal su kaynaklarıyla çevrili lüks villaların büyüleyici dünyasına göz atın.";

  return (
    <div className="relative pt-20">
      <div className="h-[60vh] relative overflow-hidden bg-gray-800">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        {heroImage && <img
          src={resizedImage(heroImage, 1920)}
          srcSet={resizedSrcSet(heroImage, [800, 1280, 1920])}
          sizes="100vw"
          onError={fallbackToOriginal(heroImage)}
          alt="Therma Prime Galeri"
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
          decoding="async"
        />}
        <div className="container-custom relative z-20 h-full flex flex-col justify-center text-white">
          <div className="max-w-3xl">
            <div className="inline-block px-3 py-1 mb-6 border border-white/30 rounded-full bg-white/10 backdrop-blur-sm animate-fade-in">
              <span className="text-sm font-medium">Galeri</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in">
              {heroTitle.includes('Therma Prime') ? (
                <>
                  Therma Prime <span className="text-therma">Galeri</span>
                </>
              ) : (
                heroTitle
              )}
            </h1>
            <p className="text-lg md:text-xl opacity-90 animate-fade-in" style={{ animationDelay: '200ms' }}>
              {heroDescription}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GalleryHero;
