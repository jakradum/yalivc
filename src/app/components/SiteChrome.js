import Navbar from './Navbar';
import Footer from './footer';
import Breadcrumb from './breadcrumb';
import { GoogleAnalytics } from '@next/third-parties/google';
import ProviderWrapper from '../data/provider-wrapper';

// The yali.vc page chrome. Note: /pitch/scheduler deliberately uses the normal site
// chrome (Navbar, Breadcrumb, Footer): a page that looks like a native part of the
// site reads as more trustworthy to a founder clicking an emailed link than a bare,
// unbranded auth screen would. Non-discoverability is handled via robots.txt +
// noindex metadata (see src/app/(site)/pitch/scheduler/layout.js).
export default function SiteChrome({ children }) {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />
      <div className="page-wrapper">
        <ProviderWrapper>
          <main id="main-content"><Breadcrumb />{children}</main>
        </ProviderWrapper>
        <Footer />
      </div>
      <GoogleAnalytics gaId="G-7F0015CFY2" />
    </>
  );
}
