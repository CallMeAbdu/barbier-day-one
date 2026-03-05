export type LanguageCode = "EN" | "FR";
export type NavSection = "home" | "services" | "team";

export type NavLabels = {
  home: string;
  services: string;
  team: string;
  shop: string;
};

export type BodyCopy = {
  heading: string;
  sectionTitle: string;
  paragraphOne: string;
  paragraphTwo: string;
};

export type Testimonial = {
  name: string;
  period: string;
  review: string;
};

export type ReviewsCopy = {
  heading: string;
  ctaLabel: string;
  items: Testimonial[];
};

export type MapCopy = {
  heading: string;
  address: string;
};

export type ServiceItem = {
  title: string;
  description: string;
  duration: string;
};

export type ServicesPageCopy = {
  heading: string;
  intro: string;
  items: ServiceItem[];
};

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  imageSrc: string;
  bookingUrl: string;
};

export type TeamPageCopy = {
  heading: string;
  intro: string;
  members: TeamMember[];
};

export type SiteCopy = {
  languageName: string;
  nav: NavLabels;
  actions: {
    bookNow: string;
  };
  body: BodyCopy;
  reviews: ReviewsCopy;
  map: MapCopy;
  servicesPage: ServicesPageCopy;
  teamPage: TeamPageCopy;
  footer: {
    text: string;
  };
};
