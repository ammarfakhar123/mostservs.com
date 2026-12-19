import ictqualAb from './course-ictqual-ab.jpg';
import ioshManaging from './course-iosh-managing.jpg';
import safetyInspection from './course-safety-inspection.jpg';
import othmHseL3 from './course-othm-hse-l3.jpg';
import othmHseL6 from './course-othm-hse-l6.jpg';
import industrialHse from './course-industrial-hse.jpg';

import aiNeural from './course-ai-neural.jpg';

import cyberL4 from './course-cyber-l4.jpg';
import cyberDefense from './course-cyber-defense.jpg';
import cyberL5Ext from './course-cyber-l5-ext.jpg';

import itL3 from './course-it-l3.jpg';
import itL4 from './course-it-l4.jpg';
import itL5 from './course-it-l5.jpg';
import itL5Ext from './course-it-l5-ext.jpg';
import itL6 from './course-it-l6.jpg';
import pythonL3 from './course-python-l3.jpg';
import pythonL6 from './course-python-l6.jpg';
import dataScienceL7 from './course-data-science-l7.jpg';

import corporateLeadership from './course-corporate-leadership.png';
import safetySeminar from './course-safety-seminar.png';
import dataScience from './course-data-science-l7.jpg';
import softwareEngineering from './course-it-l6.jpg';
import digitalLearning from './course-it-l3.jpg';

import hseBanner from '../images/hse-banner.jpg';
import aiBanner from '../images/ai-banner.jpg';
import cyberBanner from '../images/cyber-banner.jpg';
import itCategoryBanner from '../images/it-category-banner.jpg';
import heroCollaboration from '../images/hero-collaboration.png';
import heroSeminar from '../images/hero-seminar.png';
import learningOnline from '../images/learning-online.png';

export {
  ictqualAb,
  ioshManaging,
  safetyInspection,
  othmHseL3,
  othmHseL6,
  industrialHse,
  aiNeural,
  cyberL4,
  cyberDefense,
  cyberL5Ext,
  itL3,
  itL4,
  itL5,
  itL5Ext,
  itL6,
  pythonL3,
  pythonL6,
  dataScienceL7,
  corporateLeadership,
  safetySeminar,
  dataScience,
  softwareEngineering,
  digitalLearning,
  hseBanner,
  aiBanner,
  cyberBanner,
  itCategoryBanner,
  heroCollaboration,
  heroSeminar,
  learningOnline,
};

// Strictly unique 1:1 image per course — zero duplicate images across courses or category banners
export const courseImageMap = {
  // HSE (6 distinct images for 6 HSE courses)
  'ictqual-ab': ictqualAb,
  'iosh': ioshManaging,
  'iosh-courses': ioshManaging,
  'iosh-managing-safely': ioshManaging,
  'aosh': safetyInspection,
  'aosh-courses': safetyInspection,
  'othm-level-3': othmHseL3,
  'othm-level-6': othmHseL6,
  'othm-level-6-occupational-health-and-safety': othmHseL6,
  'othm-level-6-diploma-in-occupational-health-and-safety': othmHseL6,
  'othm-level-7': industrialHse,
  'othm-level-7-occupational-health-and-safety': industrialHse,
  'othm-level-7-occupational-health-and-safety-management': industrialHse,
  'othm-level-7-diploma-in-occupational-health-and-safety-management': industrialHse,

  // Artificial Intelligence (distinct from AI category banner)
  'othm-level-7-diploma-in-artificial-intelligence': aiNeural,

  // Cyber Security (3 distinct images for 3 Cyber courses, all distinct from Cyber category banner)
  'othm-level-4-diploma-in-cyber-security': cyberL4,
  'othm-level-5-diploma-in-cyber-security': cyberDefense,
  'othm-level-5-extended-diploma-in-cyber-security': cyberL5Ext,

  // Information Technology (8 distinct images for 8 IT/Python/Data Science courses, all distinct from IT banner)
  'othm-level-3-foundation-diploma-in-information-technology': itL3,
  'othm-level-4-diploma-in-information-technology': itL4,
  'othm-level-5-diploma-in-information-technology': itL5,
  'othm-level-5-extended-diploma-in-information-technology': itL5Ext,
  'othm-level-6-diploma-in-information-technology': itL6,
  'othm-level-3-certificate-in-python': pythonL3,
  'othm-level-6-certificate-in-python': pythonL6,
  'othm-level-7-diploma-in-data-science': dataScienceL7,
};

export function getCourseImage(slug, categorySlug) {
  if (slug && courseImageMap[slug]) {
    return courseImageMap[slug];
  }

  if (categorySlug === 'artificial-intelligence' || slug?.includes('ai') || slug?.includes('artificial')) {
    return aiNeural;
  }
  if (categorySlug === 'cyber-security' || slug?.includes('cyber')) {
    return cyberDefense;
  }
  if (categorySlug === 'information-technology' || slug?.includes('data-science') || slug?.includes('python')) {
    if (slug?.includes('data-science')) return dataScienceL7;
    if (slug?.includes('python')) return pythonL6;
    return itL6;
  }
  if (categorySlug === 'hse' || slug?.includes('safety') || slug?.includes('hse')) {
    return industrialHse;
  }

  return othmHseL6;
}
