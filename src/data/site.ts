// Site-wide config — NOT a content collection. Webflow models this as two
// CMS collections (Practice Information, Practice Social Links) but both
// are effectively singletons, not repeatable content. See
// Skeleton-Build-Spec.md §4.2. Per-client values get filled in here (or in
// a sibling .json this module imports) during client intake.
//
// NOTE (2026-09-08): direct social-profile links used to live here as a
// plain array (`socialLinks`). They're now their own real content
// collection (src/content/social-links/, accessed via
// getAllSocialLinks()) so each platform's icon renders from the inline-SVG
// library in src/lib/icons/social.ts instead of a name string — see
// content.config.ts. googleReviewsLink/facebookReviewsLink/yelpReviewLink
// below are a different thing (review-platform CTA links used by
// ReputationWidget), unaffected by that move.

export interface SiteInfo {
  practiceName: string;
  // The number SHOWN everywhere. Every tel: link dials callTrackingNumber when
  // set, else this — always build links with phoneHref() from
  // src/lib/utils/phone.ts, never by hand (check:links enforces one number).
  phoneNumber?: string;
  callTrackingNumber?: string; // e.g. "+18635914728" — dialed, never displayed
  email?: string;
  address?: string; // street line — see showStreetAddress
  addressLine2?: string; // "City, ST 00000"
  addressLocality?: string; // city, for the schema PostalAddress
  addressRegion?: string; // state, e.g. "FL"
  postalCode?: string;
  addressLink?: string;
  // Publish the street address? Defaults to true, or to FALSE when mobileVet
  // is true (a mobile/home-based business usually works from a private home).
  // When false, getSiteInfo() drops address, addressLink and mapEmbedLink, so
  // no component, page or schema node can leak it; city/ZIP stay.
  // Confirm with the client at intake — never publish a home address by default.
  showStreetAddress?: boolean;
  mobileVet?: boolean;
  serviceAreaOfCoverage?: string; // comma-separated cities; becomes schema areaServed
  // Primary booking action — every "book" CTA (header button, service pages'
  // closing block, CTA bands) reads these instead of hard-coding a route.
  bookingUrl?: string;
  bookingLabel?: string;
  businessDescription?: string; // one or two plain sentences for the schema Business node
  // Machine-readable hours for schema (hours above is display HTML), e.g.
  // [{ dayOfWeek: ["Monday","Tuesday"], opens: "08:00", closes: "18:00" }]
  openingHoursSpecification?: { dayOfWeek: string[]; opens: string; closes: string }[];
  hours?: string; // rich text/HTML — formatted hours table, not a plain string
  afterHours?: string; // rich text/HTML
  mapEmbedLink?: string;
  googleReviewsLink?: string;
  facebookReviewsLink?: string;
  yelpReviewLink?: string;
  googleRating?: number; // static fallback shown until googleWidgetId is configured
  googleReviewCount?: number;
  logoColor?: string; // asset path
  logoWhite?: string; // asset path
  footerAbout?: string; // ~160-char practice blurb, Footer's About Us column
  cityState?: string; // "[CITY, ST]" display string
  googleWidgetId?: string;
  // UserWay accessibility-widget account id. Optional override only — leave
  // unset to use the agency's own company-wide account (E6izlREqK3, baked
  // into AccessibilityWidget.astro as the default); set this only if a
  // specific client needs their own separate UserWay account.
  userwayAccountId?: string;
  url?: string; // site's canonical origin, e.g. "https://example.com" — the SINGLE
  // place the domain is configured. astro.config.mjs imports this file directly
  // and sets Astro's `site` from this field, so canonical URLs, OG/Twitter tags,
  // and the sitemap all derive from it automatically — never hard-code the
  // domain anywhere else. MUST be the real production domain (no trailing
  // slash) before launch, or canonical/sitemap URLs will point at the
  // placeholder below.
  // Schema.org @type for the site-wide Business node (see Skeleton-Build-Spec.md
  // §9/§14 item 8). Set it from intake — defaults to "VeterinaryCare", but a
  // non-clinic client (trainer, groomer, boarding) is NOT VeterinaryCare:
  // use e.g. ["LocalBusiness", "ProfessionalService"]. A mobile business
  // also sets mobileVet + serviceAreaOfCoverage (→ areaServed).
  businessSchemaType?: string | string[];
  // Google Tag Manager container id (e.g. "GTM-XXXXXXX"). BaseLayout loads it when set.
  gtmId?: string;
  // Thin promo bar above the header (Webflow "info side bar"). Omit to hide it.
  announcement?: { text: string; linkText?: string; href?: string };
  // Header "Pet portal" button and For Pet Owners menu item (Webflow navbar).
  petPortalUrl?: string;
  // "Order Food and Meds" nav item — the practice's online pharmacy.
  pharmacyUrl?: string;
}

// Sandy Paws Animal Hospital (Orange Park, FL) — from the Webflow CMS Practice Information item
// (site 6643607c7d9d843659792dbf) and the live header/footer markup, 2026-11-30.
export const siteInfo: SiteInfo = {
  practiceName: "Sandy Paws Animal Hospital",
  phoneNumber: "(904) 278-0600",
  callTrackingNumber: "+19046743655",
  email: "info@sandypawsanimalhospital.com",
  address: "550 Wells Road, Suite 17,",
  addressLine2: "Orange Park, FL 32073",
  addressLocality: "Orange Park",
  addressRegion: "FL",
  postalCode: "32073",
  addressLink: "https://maps.app.goo.gl/spXsJwNsBjwQgEFF7",
  mobileVet: false,
  serviceAreaOfCoverage: "Orange Park",
  businessSchemaType: "VeterinaryCare",
  bookingUrl: "/appointment-request",
  bookingLabel: "Book Now",
  businessDescription:
    "Sandy Paws Animal Hospital provides wellness exams, vaccinations, dental care, surgery, diagnostics, laser therapy and emergency care for pets in Orange Park, FL.",
  openingHoursSpecification: [
    { dayOfWeek: ["Monday", "Tuesday", "Wednesday"], opens: "07:30", closes: "18:00" },
    { dayOfWeek: ["Thursday", "Friday"], opens: "07:30", closes: "19:00" },
  ],
  hours: "<p>Monday thru Wednesday 7:30AM-6:00PM<br>Thursday and Friday 7:30AM-7:00PM</p>",
  mapEmbedLink:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3448.8246962606977!2d-81.7082710246494!3d30.185001274853082!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88e5c700c1e8d22d%3A0x1788d4530be1ec01!2sSandy%20Paws%20Animal%20Hospital!5e0!3m2!1sen!2sdo!4v1726605346833!5m2!1sen!2sdo",
  googleReviewsLink:
    "https://www.google.com/search?hl=en-CO&gl=co&q=Sandy+Paws+Animal+Hospital,+550+Wells+Rd+Suite+17,+Orange+Park,+FL+32073,+United+States&ludocid=1695838712851721217&lsig=AB86z5XZfAU_rZZkepCme2v1nTue#lrd=0x88e5c700c1e8d22d:0x1788d4530be1ec01,1,,,,",
  facebookReviewsLink: "https://www.facebook.com/SandyPawsAnimalHospital/",
  yelpReviewLink:
    "https://www.yelp.com/biz/sandy-paws-animal-hospital-orange-park?osq=sandy+paws+animal+hospital&override_cta=Request+a+consultation",
  googleRating: 4.8, // the floating pill's static fallback on live
  googleWidgetId: "ChIJLdLowQDH5YgRAezhC1PUiBc",
  cityState: "Orange Park, FL",
  url: "https://www.sandypawsanimalhospital.com", // live apex redirects to www
  logoWhite: "/logo-white.svg",
  logoColor: "/logo-color.svg",
  gtmId: "GTM-M34NMR8L",
  userwayAccountId: "E6izlREqK3",
  petPortalUrl: "https://petportal.vet/spah",
  pharmacyUrl: "https://sandypawsanimalhospital.ourvet.com/pet/",
};
