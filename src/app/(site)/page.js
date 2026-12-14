

import React from 'react';
import Link from 'next/link';
import { getCompanies, getNews, getTeamMembers, getCategories, getSocialUpdates, getFAQs } from '@/lib/sanity-queries';
import { getSiteStats } from '@/lib/site-stats';
import landingStyles from '../landing-page-styles/landingscroll.module.css';
import { DottedLogoGraphic } from '../components/icons/background svgs/graphic bg';
import { ViewfinderIcon } from '../components/icons/small-icons/viewfinder-icon';
import { Graphicfg } from '../components/icons/background svgs/graphicfg';
import missionStyles from '../landing-page-styles/mission-statement.module.css';
import teamStyles from '../landing-page-styles/team.module.css';
import separatorStyles from '../landing-page-styles/separator.module.css';
import HeaderFlex from '../components/icons/headerflex';
import MissionStatement from '../components/missionstatement';
import companyStyles from '../landing-page-styles/companies.module.css';
import CompanyGrid from '../components/companygrid';
import NewsSection from '../components/newssection.js';
import TeamsLPComponent from '../components/teams-lp-component';
import SocialUpdates from '../components/socialupdates';
import FAQSection from '../components/faqsection';
import Button from '../components/button';
import JsonLd from '../components/JsonLd';
import HomeMotion from '../components/HomeMotion';
import '../landing-page-styles/home-motion.css';

export const revalidate = 60;

export const metadata = {
  title: 'Yali Capital | Deep Tech Venture Capital in Bangalore, India',
  description: 'Yali Capital is a Bangalore-based venture capital firm investing in early-stage deep tech startups across Semiconductors, Robotics, Genomics, Aerospace, and AI. Helping India\'s tech innovation soar.',
  alternates: {
    canonical: 'https://yali.vc/',
  },
  openGraph: {
    title: 'Yali Capital | Deep Tech Venture Capital in Bangalore, India',
    description: 'Yali Capital is a Bangalore-based venture capital firm investing in early-stage deep tech startups across Semiconductors, Robotics, Genomics, Aerospace, and AI.',
    url: 'https://yali.vc/',
    type: 'website',
  },
  twitter: {
    title: 'Yali Capital | Deep Tech Venture Capital in Bangalore, India',
    description: 'Yali Capital is a Bangalore-based venture capital firm investing in early-stage deep tech startups across Semiconductors, Robotics, Genomics, Aerospace, and AI.',
  },
};


const TechnologiesArticle = ({ categories }) => {
  const technologies = categories.map(cat => cat.name);
  const repeatTechnologies = (arr, times) => [].concat(...Array(times).fill(arr));
  const repeatedTechnologies = repeatTechnologies(technologies, 6);


  return (
    <div className={separatorStyles.containerWrapper} data-ticker>
      <div className={separatorStyles.repeatingContainer} data-ticker-track>
        {repeatedTechnologies.map((tech, index) => (
          <React.Fragment key={`${tech}-${index}`}>
            {index > 0 && <span className={separatorStyles.separator}>·</span>}
            <span className={separatorStyles.technology}>{tech}</span>
          </React.Fragment>
        ))}
        {/* Second copy so the desktop ticker (home-motion.css) can loop seamlessly. */}
        {repeatedTechnologies.map((tech, index) => (
          <React.Fragment key={`dup-${tech}-${index}`}>
            <span className={separatorStyles.separator} aria-hidden="true">·</span>
            <span className={separatorStyles.technology} aria-hidden="true">{tech}</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default async function HomePage() {
  const [companies, news, sanityTeam, categories, socialUpdates, faqs, siteStats] = await Promise.all([
    getCompanies(),
    getNews(),
    getTeamMembers(),
    getCategories(),
    getSocialUpdates(5),
    getFAQs('homepage'),
    getSiteStats(),
  ]);

const team = sanityTeam;

  return (
    <main>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Yali Capital',
        url: 'https://yali.vc',
        logo: 'https://yali.vc/yali-logo.png',
        description: 'Deep tech venture capital firm in Bangalore investing in AI, robotics, semiconductors, life sciences, and aerospace.',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bangalore',
          addressCountry: 'IN',
        },
        sameAs: [
          'https://www.linkedin.com/company/yali-capital',
        ],
      }} />
      <section className={landingStyles.heroSection}>
        <aside className={landingStyles.contentWrapper}>
          <div className={landingStyles.headingBox}>
            <p>
              We believe the next wave of large-scale innovation will have roots in deep tech. As a venture capital firm with investments across
              sectors like Semiconductors, Robotics, Genomics, Aerospace, and AI, we're helping India's tech startups build
              for the future through strategic tech investing, and we are only getting started.
            </p>
            <div className={landingStyles.headerFlex}>
              <ViewfinderIcon />
              <h1 data-typewrite>Helping India's deep tech soar. Because, our growth story is still being written.</h1>
              <ViewfinderIcon />
            </div>
            <Link href="/pitch" className={landingStyles.pitchLink} aria-label="For Founders">
              Founders: pitch to us ↗
            </Link>
          </div>
        </aside>
        <aside className={landingStyles.graphicWrapper}>
          <div className={landingStyles.graphicFg} data-lion>
            <Graphicfg />
          </div>
          <div className={landingStyles.dottedLogo} data-dots>
            <DottedLogoGraphic />
          </div>
        </aside>
      </section>

       <TechnologiesArticle categories={categories} /> {/* test comment for feature branch */}

      <section className={missionStyles.sectionBG}>
        <MissionStatement stats={siteStats} />
      </section>

      <section className={companyStyles.section}>
        <div className={companyStyles.titleSec}>
          <HeaderFlex title="Our companies make us proud" color="black" desktopMaxWidth={'45%'} />
        </div>
        <CompanyGrid companies={companies} companyCount={siteStats.companyCount} />
      </section>

      <section className={teamStyles.teamSec}>
        <header className={teamStyles.titleSec}>
          <div className={teamStyles.titleSecFlex}>
            <HeaderFlex title="Meet the Yali team" color="black" desktopMaxWidth={'50%'} />
            <aside>
              <p>
                The team at Yali Capital is armed with an impressive track record of successful investment history, and
                a combined 60 years in the deep tech domain.
              </p>
            </aside>
          </div>
        </header>
        <TeamsLPComponent teamMembers={team} />
      </section>

      {socialUpdates && socialUpdates.length > 0 && (
        <section>
          <div className={companyStyles.titleSec}>
            <HeaderFlex title="From our socials" color="black" desktopMaxWidth={'35%'} mobileMaxWidth={'80%'} />
          </div>
          <SocialUpdates updates={socialUpdates} />
        </section>
      )}

      <section>
        <div className={companyStyles.titleSec}>
          <HeaderFlex title="Yali in the news" color="black" desktopMaxWidth={'35%'} mobileMaxWidth={'80%'} />
        </div>
        <NewsSection news={news} />
      </section>

      {faqs && faqs.length > 0 && (
        <section>
          <div className={companyStyles.titleSec}>
            <HeaderFlex title="Frequently asked questions" color="black" desktopMaxWidth={'50%'} mobileMaxWidth={'90%'} />
          </div>
          <FAQSection faqs={faqs} />
        </section>
      )}
      <HomeMotion />
    </main>
  );
}

// export default function HomePage() {
//   return (
//     <DataProvider>
//       <HomeContent />
//     </DataProvider>
//   );
// }
