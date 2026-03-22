/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { FeaturedMenu } from "./components/FeaturedMenu";
import { RewardsStrip } from "./components/RewardsStrip";
import { BrandStory } from "./components/BrandStory";
import { AppDownload } from "./components/AppDownload";
import { LocalStores } from "./components/LocalStores";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-sb-cream pt-20">
      <Navbar />
      <main>
        <Hero />
        <FeaturedMenu />
        <RewardsStrip />
        <BrandStory />
        <AppDownload />
        <LocalStores />
      </main>
      <Footer />
    </div>
  );
}
