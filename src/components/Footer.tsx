import { motion } from "motion/react";

export function Footer() {
  return (
    <footer className="bg-white pt-16 pb-8 border-t border-gray-200">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
          <div className="lg:col-span-2">
            <div className="w-12 h-12 bg-sb-green rounded-full flex items-center justify-center text-white font-display font-bold text-xl mb-6">
              S
            </div>
            <p className="text-sb-dark/70 font-body text-sm max-w-xs mb-6">
              To inspire and nurture the human spirit—one person, one cup and one neighborhood at a time.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-sb-dark mb-4">About Us</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-sb-dark/70 hover:text-sb-dark transition-colors">Our Company</a></li>
              <li><a href="#" className="text-sm text-sb-dark/70 hover:text-sb-dark transition-colors">Our Coffee</a></li>
              <li><a href="#" className="text-sm text-sb-dark/70 hover:text-sb-dark transition-colors">Stories and News</a></li>
              <li><a href="#" className="text-sm text-sb-dark/70 hover:text-sb-dark transition-colors">Customer Service</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-sb-dark mb-4">Careers</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-sb-dark/70 hover:text-sb-dark transition-colors">Culture and Values</a></li>
              <li><a href="#" className="text-sm text-sb-dark/70 hover:text-sb-dark transition-colors">Inclusion, Diversity, and Equity</a></li>
              <li><a href="#" className="text-sm text-sb-dark/70 hover:text-sb-dark transition-colors">College Achievement Plan</a></li>
              <li><a href="#" className="text-sm text-sb-dark/70 hover:text-sb-dark transition-colors">U.S. Careers</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-sb-dark mb-4">Social Impact</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-sb-dark/70 hover:text-sb-dark transition-colors">People</a></li>
              <li><a href="#" className="text-sm text-sb-dark/70 hover:text-sb-dark transition-colors">Planet</a></li>
              <li><a href="#" className="text-sm text-sb-dark/70 hover:text-sb-dark transition-colors">Environmental and Social Impact Reporting</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <ul className="flex flex-wrap items-center gap-4 md:gap-8">
            <li><a href="#" className="text-sm text-sb-dark hover:underline">Web Accessibility</a></li>
            <li><a href="#" className="text-sm text-sb-dark hover:underline">Privacy Notice</a></li>
            <li><a href="#" className="text-sm text-sb-dark hover:underline">Terms of Use</a></li>
            <li><a href="#" className="text-sm text-sb-dark hover:underline">Cookie Preferences</a></li>
          </ul>
          <p className="text-sm text-sb-dark/50">
            © 2026 Starbucks Coffee Company. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
