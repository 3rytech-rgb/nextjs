// src/components/layout/Header.tsx
import Link from 'next/link';
import { SocialMediaLinks } from '../social/SocialMediaLinks';
import { MainMenu } from '../navigation/MainMenu';
import { SearchBar } from '../navigation/SearchBar';

export function Header() {
  return (
    <header className="bg-white shadow-sm border-b">
        {/* Top bar with social links */}
        <div className="bg-[#ED1C24] text-white py-2">
         <div className="container mx-auto px-4">
           <div className="flex justify-between items-center text-sm">
             <SocialMediaLinks />
             <div className="flex items-center space-x-4">
               <span>22.7°C Malaysia</span>
               <span className="text-gray-300">Wednesday, December 17, 2025</span>
             </div>
           </div>
         </div>
       </div>

        {/* Main navigation */}
        <nav className="bg-[#ED1C24]">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="text-white text-2xl font-bold">
              The Sun Malaysia
            </Link>
            <MainMenu />
            <SearchBar />
          </div>
        </div>
      </nav>
    </header>
  );
}