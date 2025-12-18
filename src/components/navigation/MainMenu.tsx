// src/components/navigation/MainMenu.tsx
import Link from 'next/link';

const menuItems = [
  { name: 'Home', href: '/' },
  { name: 'News', href: '/news', children: [
    { name: 'Malaysia', href: '/news/malaysia' },
    { name: 'Politics', href: '/news/politics' },
    { name: 'Crime', href: '/news/crime' },
    { name: 'Courts', href: '/news/courts' },
    { name: 'People & Issues', href: '/news/people-issues' },
    { name: 'Asia', href: '/news/asia' },
    { name: 'World', href: '/news/world' },
    { name: 'Going Viral', href: '/news/going-viral' },
  ]},
  { name: 'Berita', href: '/berita', children: [
    { name: 'Tempatan', href: '/berita/tempatan' },
    { name: 'Dunia', href: '/berita/dunia' },
    { name: 'Sedang Viral', href: '/berita/sedang-viral' },
  ]},
  { name: 'Sports', href: '/sports', children: [
    { name: 'Athletics', href: '/sports/athletics' },
    { name: 'Badminton', href: '/sports/badminton' },
    { name: 'Basketball', href: '/sports/basketball' },
    { name: 'Cricket', href: '/sports/cricket' },
    { name: 'Cycling', href: '/sports/cycling' },
    { name: 'F1', href: '/sports/f1' },
    { name: 'Football', href: '/sports/football' },
    { name: 'Golf', href: '/sports/golf' },
    { name: 'MotoGP', href: '/sports/motogp' },
    { name: 'Squash', href: '/sports/squash' },
    { name: 'Tennis', href: '/sports/tennis' },
  ]},
  { name: 'Opinion', href: '/opinion' },
  { name: 'Lifestyle', href: '/lifestyle', children: [
    { name: 'Food & Beverage', href: '/lifestyle/food-beverage' },
    { name: 'Entertainment', href: '/lifestyle/entertainment' },
    { name: 'Travel & Leisure', href: '/lifestyle/travel-leisure' },
    { name: 'Family & Parenting', href: '/lifestyle/family-parenting' },
    { name: 'Technology & Social Media', href: '/lifestyle/technology-social-media' },
    { name: 'Fashion & Beauty', href: '/lifestyle/fashion-beauty' },
    { name: 'Health', href: '/lifestyle/health' },
    { name: 'Home & Living', href: '/lifestyle/home-living' },
    { name: 'Spotlight', href: '/lifestyle/spotlight' },
  ]},
  { name: 'Business', href: '/business', children: [
    { name: 'Local', href: '/business/local' },
    { name: 'Global', href: '/business/global' },
    { name: 'ASEAN', href: '/business/asean' },
    { name: 'SMEs / MSMEs', href: '/business/smes-msmes' },
    { name: 'Corporate News', href: '/business/corporate-news' },
  ]},
  { name: 'Classifieds', href: '/classifieds' },
  { name: 'Motoring', href: '/motoring', children: [
    { name: 'Bike', href: '/motoring/bike' },
    { name: 'Car', href: '/motoring/car' },
  ]},
  { name: 'Education', href: '/education' },
  { name: 'Events', href: '/events' },
  { name: 'ASEAN', href: '/asean' },
  { name: 'Company', href: '/company', children: [
    { name: 'About Us', href: '/company/about-us' },
    { name: 'Disclaimer', href: '/company/disclaimer' },
    { name: 'Privacy & Policy', href: '/company/privacy-policy' },
    { name: 'Contact Us', href: '/company/contact-us' },
    { name: 'Subscribe', href: '/company/subscribe' },
    { name: 'Newspaper', href: '/company/newspaper' },
    { name: 'Advertise', href: '/company/advertise' },
    { name: 'Our Rate Card', href: '/company/our-rate-card' },
    { name: 'Classifieds', href: '/company/classifieds' },
    { name: 'Blogger', href: '/company/blogger' },
  ]},
];

export function MainMenu() {
  return (
    <nav className="hidden md:flex space-x-6">
      {menuItems.map((item) => (
        <div key={item.name} className="relative group">
          <Link
            href={item.href}
            className="text-white hover:text-gray-200 transition-colors font-medium py-2 px-3 rounded"
          >
            {item.name}
          </Link>
          {item.children && (
            <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="py-1">
                {item.children.map((child) => (
                  <Link
                    key={child.name}
                    href={child.href}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    {child.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </nav>
  );
}