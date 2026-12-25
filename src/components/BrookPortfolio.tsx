import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { MarqueeTape } from './MarqueeTape';
import { ProfileAndDisciplines } from './ProfileAndDisciplines';
import { ExperienceSection } from './ExperienceSection';
import { GalleryAndVideos } from './GalleryAndVideos';
import { PackagesSection } from './PackagesSection';
import { ServicesAndContact } from './ServicesAndContact';
import { PhotoLightboxModal } from './PhotoLightboxModal';
import { SITE, type ContentPackage } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/usePortfolioMotion';
import { useSeoMetadata } from '../hooks/useSeoMetadata';

export function BrookPortfolio() {
  useSeoMetadata();
  const reducedMotion = useReducedMotion();
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(
    null
  );
  const [selectedPackage, setSelectedPackage] = useState<ContentPackage | null>(
    null
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-obsidian text-ivory font-body">
        <div
          aria-hidden="true"
          className="fixed inset-x-0 top-0 h-[env(safe-area-inset-top,0px)] bg-obsidian z-30"
        />
        <Navbar />
        <HeroSection reducedMotion={reducedMotion} />
        <MarqueeTape />
        <main>
          <ProfileAndDisciplines onOpenPhoto={setSelectedPhotoIndex} />
          <ExperienceSection onOpenPhoto={setSelectedPhotoIndex} />
          <GalleryAndVideos
            reducedMotion={reducedMotion}
            onOpenPhoto={setSelectedPhotoIndex}
          />
          <PackagesSection
            selectedPackage={selectedPackage}
            onSelectPackage={setSelectedPackage}
          />
          <ServicesAndContact
            selectedPackage={selectedPackage}
            onClearPackage={() => setSelectedPackage(null)}
          />
        </main>
        <PhotoLightboxModal
          photos={SITE.photos}
          selectedIndex={selectedPhotoIndex}
          onClose={() => setSelectedPhotoIndex(null)}
          onSelect={setSelectedPhotoIndex}
        />
      </div>
    </MotionConfig>
  );
}

export default BrookPortfolio;
