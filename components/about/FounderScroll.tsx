
import React from 'react';
import { StorySection } from '../BrandStory';

const FOUNDER_IMAGE = "/images/marina.png";

export const FounderScroll: React.FC = () => {
    return (
        <StorySection
            imageSrc={FOUNDER_IMAGE}
            imageAlt="Marina Ševkušić"
            badgeText="Osnivač & Kreator"
            badgeTitle="Marina Ševkušić"
            sectionTitle="Osnivač"
            title={
                <>
                    Svijet Građen na <br />
                    <span className="italic text-maison-gold">Principima</span>
                </>
            }
            quote="Ne gradim brend radi titule. Gradim ga radi standarda."
        >
            <p>
                <span className="text-maison-gold text-lg font-serif italic mr-1">"Postoje trenuci koji nas oblikuju."</span> Ne zato što smo ih željeli, već zato što smo ih morali preživjeti. Prije mnogo godina zakoračila sam u svijet gdje se uspjeh mjeri titulama. Izabrala sam put kojim se rjeđe ide — put dostojanstva.
            </p>
            <p>
                Maison de MS nije nastao preko noći. On je rezultat odluke da se nikada ne napravi kompromis između kvaliteta i profita. Između istine i popularnosti.
            </p>
        </StorySection>
    );
};
