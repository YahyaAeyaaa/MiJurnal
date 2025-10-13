import React from 'react'
import ApplicationLayout from '../components/ApplicationLayout'
import heroData from '../data/heroData.json'
import featuresMengajar from '../data/featuresMengajar.json'

const JurnalMengajar = () => {
  return (
    <ApplicationLayout 
      heroData={heroData.jurnalMengajar}
      featuresData={featuresMengajar}
    />
  )
}

export default JurnalMengajar
