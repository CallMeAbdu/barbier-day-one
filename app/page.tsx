"use client";

import Body from "./components/Body";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { contentByLanguage } from "./languages/contentByLanguage";
import { usePersistentLanguage } from "./languages/usePersistentLanguage";

const SHOP_URL = "https://example.com";
const BOOK_NOW_URL = "https://barbierdayone.setmore.com/book";
const INSTAGRAM_URL = "https://www.instagram.com/barbierdayone/?hl=en";

export default function HomePage() {
  const { language, nextLanguage, toggleLanguage } = usePersistentLanguage("EN");
  const currentCopy = contentByLanguage[language];
  const nextCopy = contentByLanguage[nextLanguage];

  return (
    <main className="min-h-screen bg-[#f5f5f5]">
      <Header
        activeNav="home"
        currentLanguageLabel={currentCopy.languageName}
        nav={currentCopy.nav}
        nextLanguageLabel={nextCopy.languageName}
        onLanguageChange={toggleLanguage}
        bookNowUrl={BOOK_NOW_URL}
        shopUrl={SHOP_URL}
        ctaLabel={currentCopy.actions.bookNow}
      />
      <Body
        body={currentCopy.body}
        reviews={currentCopy.reviews}
        map={currentCopy.map}
        ctaLabel={currentCopy.actions.bookNow}
      />
      <Footer
        activeNav="home"
        nav={currentCopy.nav}
        locationLabel={currentCopy.map.heading}
        locationAddress={currentCopy.map.address}
        copyrightText={currentCopy.footer.text}
        ctaLabel={currentCopy.actions.bookNow}
        currentLanguageLabel={currentCopy.languageName}
        nextLanguageLabel={nextCopy.languageName}
        instagramUrl={INSTAGRAM_URL}
        shopUrl={SHOP_URL}
        bookNowUrl={BOOK_NOW_URL}
        onLanguageChange={toggleLanguage}
      />
    </main>
  );
}



