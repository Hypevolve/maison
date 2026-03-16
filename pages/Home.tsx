import { Hero } from '../components/Hero';
import { ProductShowcase } from '../components/ProductShowcase';
import { Ingredients } from '../components/Ingredients';
import { Seo } from '../components/Seo';

export const Home = () => {
    return (
        <>
            <Seo
                title="Maison de MS | Haute Cosmétique Banja Luka"
                description="Ultra-luksuzna njega kože prožeta 24k zlatom i rijetkim biljkama. Doživite alkemiju vječne blistavosti."
                path="/"
                schemaJsonLd={{
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "Organization",
                            "name": "Maison de MS",
                            "url": "https://www.maisondems.com",
                            "logo": "https://www.maisondems.com/images/hero.webp",
                            "areaServed": "BA",
                            "email": "contact@maisondems.com"
                        },
                        {
                            "@type": "WebSite",
                            "name": "Maison de MS",
                            "url": "https://www.maisondems.com"
                        }
                    ]
                }}
            />
            <Hero />
            <ProductShowcase />
            <Ingredients />
        </>
    );
};
