import React, { useEffect } from 'react';
import AboutHero from '../components/about/AboutHero';
import CategoryStatsBar from '../components/category/CategoryStatsBar';
import MissionVision from '../components/about/MissionVision';
import CoreValues from '../components/about/CoreValues';
import AccreditationPartners from '../components/about/AccreditationPartners';
import IslamabadHeadquarters from '../components/about/IslamabadHeadquarters';
import CourseInquiryCTA from '../components/course/CourseInquiryCTA';

export default function AboutUsPage({ onOpenEnquiry }) {
  useEffect(() => {
    document.title = 'About Us | MOST Services Pvt Ltd';
  }, []);

  return (
    <div className="bg-white">
      {/* 1. Astutis Photographic Split Hero */}
      <AboutHero />

      {/* 2. Astutis Full-Width Dark Value Strip */}
      <CategoryStatsBar />

      {/* 3. Astutis 2-Column Editorial Overview + Mission & Vision */}
      <MissionVision />

      {/* 4. Astutis Dark Navy Core Values Spotlight Band */}
      <CoreValues />

      {/* 5. Astutis 4-Column Awarding Partners Catalogue */}
      <AccreditationPartners />

      {/* 6. Astutis Circular-Masked Photo Split — Islamabad Headquarters */}
      <IslamabadHeadquarters />

      {/* 7. Bottom Consultation CTA Banner */}
      <CourseInquiryCTA courseTitle="General Inquiry" onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}
