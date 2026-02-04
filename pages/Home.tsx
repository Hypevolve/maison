import React from 'react';
import Hero from '../components/Hero';
import ProductShowcase from '../components/ProductShowcase';
import BrandStory from '../components/BrandStory';
import Ingredients from '../components/Ingredients';

export const Home = () => {
    return (
        <>
            <Hero />
            <ProductShowcase />
            <BrandStory />
            <Ingredients />
        </>
    );
};
