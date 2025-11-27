import React from "react";
import ApplicationLayout from "../components/ApplicationLayout";
import featuresData from "../data/features.json";
import heroData from "../data/heroData.json";
// import { HERO_SLUGS } from "../constants/heroSlugs";
// import { useHeroBanner } from "../hooks/useHeroBanner";
// import { SECTION_IDS } from "../../../constants/sections";
// import { buildHeroProps } from "../utils/heroMapper";

const JurnalSiswa = () => {
  // Fetching dinonaktifkan untuk Jurnal Siswa, pakai data static
  // const { data: heroBanner } = useHeroBanner({
  //   sectionId: SECTION_IDS.APPLICATION_HERO_SECTION,
  //   slug: HERO_SLUGS.JURNAL_SISWA,
  // });
  // const mergedHeroData = buildHeroProps(heroData.jurnalSiswa, heroBanner);

  return (
    <ApplicationLayout heroData={heroData.jurnalSiswa} featuresData={featuresData} />
  );
};

export default JurnalSiswa;
