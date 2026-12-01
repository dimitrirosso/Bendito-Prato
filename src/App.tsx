/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { GastronomyAndBuffet } from "./components/GastronomyAndBuffet";
import { HighlightsAndExperience } from "./components/HighlightsAndExperience";
import { EventsSection } from "./components/EventsSection";
import { ReviewsAndLocation } from "./components/ReviewsAndLocation";
import { InstagramAndFooter } from "./components/InstagramAndFooter";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F1E7] text-[#292A26]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <GastronomyAndBuffet />
        <HighlightsAndExperience />
        <EventsSection />
        <ReviewsAndLocation />
        <InstagramAndFooter />
      </main>
    </div>
  );
}
