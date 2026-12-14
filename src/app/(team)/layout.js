export const metadata = {
  title: 'Yali Team',
  robots: 'noindex, nofollow',
};

export default function TeamLayout({ children }) {
  return <div data-subdomain style={{ display: 'contents' }}>{children}</div>;
}
