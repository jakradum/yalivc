import { Suspense } from 'react';
import './portal-globals.css';
import NavigationLoader from './partners/NavigationLoader';
import ActivityTracker from './ActivityTracker';

export const metadata = {
  title: "Limited Partners' Reports | Yali Capital",
  description: "Limited Partners' Reports - Quarterly Reports and Fund Updates",
  robots: 'noindex, nofollow',
};

export default function PortalLayout({ children }) {
  return (
    <div data-subdomain style={{ display: 'contents' }}>
      <Suspense fallback={null}>
        <NavigationLoader />
      </Suspense>
      <ActivityTracker />
      {children}
    </div>
  );
}
