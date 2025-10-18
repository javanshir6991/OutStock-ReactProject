import React, { useState } from 'react';
import HeroCardSection from '../../sections/HeroCardSection';
import ProductList from '../../sections/ProductList';
import LogoSection from '@/components/sections/LogoSection';
import InfoSection from '@/components/sections/InfoSection';


export default function HeroProductSection() {
    return (
        <>
            <HeroCardSection />
            <ProductList />
            <LogoSection />
            <InfoSection />
        </>
    )
}