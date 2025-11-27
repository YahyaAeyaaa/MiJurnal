import React from "react";
import ApplicationLayout from "../components/ApplicationLayout";
import heroData from "../data/heroData.json";
import featuresMengajar from "../data/featuresMengajar.json";
import { HERO_SLUGS } from "../constants/heroSlugs";
import { useHeroBanner } from "../hooks/useHeroBanner";
import { SECTION_IDS } from "../../../constants/sections";
import { buildHeroProps } from "../utils/heroMapper";

const JurnalMengajar = () => {
  const { data: heroBanner } = useHeroBanner({
    sectionId: SECTION_IDS.APPLICATION_HERO_SECTION,
    slug: HERO_SLUGS.JURNAL_MENGAJAR,
  });

  const mergedHeroData = buildHeroProps(heroData.jurnalMengajar, heroBanner);

  return (
    <ApplicationLayout
      heroData={mergedHeroData}
      featuresData={featuresMengajar}
    />
  );
};

export default JurnalMengajar;
