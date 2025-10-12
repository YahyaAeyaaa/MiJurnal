import React from 'react'
import ApplicationLayout from '../components/ApplicationLayout'
import featuresData from '../data/features.json'
import heroData from '../data/heroData.json'

const JurnalSiswa = () => {
  return (
    <ApplicationLayout 
      heroData={heroData.jurnalSiswa}
      featuresData={featuresData}
    />
  )
}

export default JurnalSiswa
