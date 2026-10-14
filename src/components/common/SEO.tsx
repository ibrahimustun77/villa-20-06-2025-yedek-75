import React, { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  ogType?: string;
  ogImage?: string;
}

const DEFAULT_TITLE = "Therma Prime | Yalova Termal Lüks Villa Projesi";
const DEFAULT_DESC = "Yalova Termal bölgesinde doğayla iç içe, özel havuzlu ve şifalı termal sulu 44 müstakil lüks villa projesi. Therma Prime ile ayrıcalıklı bir yaşam sizleri bekliyor.";
const DEFAULT_KEYWORDS = "Therma Prime, Yalova villa, Yalova Termal villa, satılık villa Yalova, termal sulu villa, özel havuzlu lüks villa";
const DEFAULT_CANONICAL = "https://thermaprime.com.tr/";
const DEFAULT_IMAGE = "https://ljzwykusbmutghjtyeiq.supabase.co/storage/v1/object/public/media-library/media-1752798656786-z2j0mhznsxl.png";

const SEO: React.FC<SEOProps> = ({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESC,
  keywords = DEFAULT_KEYWORDS,
  canonical = DEFAULT_CANONICAL,
  ogType = "website",
  ogImage = DEFAULT_IMAGE,
}) => {
  useEffect(() => {
    // 1. Title
    document.title = title;

    // Helper function to update or create meta tag
    const setMetaTag = (attrName: 'name' | 'property', attrValue: string, content: string) => {
      let meta = document.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attrName, attrValue);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // 2. Standard Meta Tags
    setMetaTag('name', 'description', description);
    if (keywords) {
      setMetaTag('name', 'keywords', keywords);
    }

    // 3. Canonical Link
    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonical);

    // 4. OpenGraph Tags
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonical);
    setMetaTag('property', 'og:type', ogType);
    if (ogImage) {
      setMetaTag('property', 'og:image', ogImage);
    }

    // 5. Twitter Card Tags
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:url', canonical);
    if (ogImage) {
      setMetaTag('name', 'twitter:image', ogImage);
    }
  }, [title, description, keywords, canonical, ogType, ogImage]);

  return null;
};

export default SEO;
