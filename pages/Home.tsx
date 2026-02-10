import { Hero } from '../components/Hero';
import { ProductShowcase } from '../components/ProductShowcase';
import { Ingredients } from '../components/Ingredients';

export const Home = () => {
    return (
        <>
            <Hero />
            <ProductShowcase />
            <Ingredients />
        </>
    );
};
