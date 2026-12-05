import type { SiteData, StaticOverviewPage } from '../types'
import { IMG, V, img } from './media'

export const siteData: SiteData = {
  header: {
    tagline: 'A UAE Destination Management Company · Part of AB Group',
    topLinks: [
      { label: 'Partner Enquiries', href: '/contact/partner-enquiries' },
      { label: 'Book a Consultation', href: '/contact/consultation-request' },
      {
        label: 'WhatsApp +971 4 585 7184',
        href: '#whatsapp',
        toastMessage: 'WhatsApp opens a chat with the AB Tours UAE team.',
      },
      {
        label: 'العربية',
        href: '#arabic',
        lang: 'ar',
        toastMessage: 'The Arabic site mirrors every page right-to-left.',
      },
    ],
    logoPrimary: 'AB.',
    logoSecondary: 'TOURS',
    logoSubtext: 'UAE',
    ctaLabel: 'Request a Quote',
    ctaHref: '/contact/request-a-quote',
    navGroups: [
      {
        key: 'uae-experiences',
        label: 'UAE Experiences',
        intro:
          'Discover the UAE through handpicked experiences, day tours, multi-city itineraries, and attraction tickets, all managed by our dedicated UAE team.',
        overviewHref: '/uae-experiences',
        featureImage: img(IMG.desert, 'UAE desert dunes', 700),
        items: [
          {
            title: 'Dubai',
            description: 'Iconic City, Souks, & Desert Experiences',
            href: '/uae-experiences/dubai',
          },
          {
            title: 'Abu Dhabi',
            description: 'Culture, Heritage & Capital Highlights',
            href: '/uae-experiences/abu-dhabi',
          },
          {
            title: 'Sharjah',
            description: 'Arts, Heritage & Museums',
            href: '/uae-experiences/sharjah',
          },
          {
            title: 'Ras Al Khaimah',
            description: 'Mountains, Adventure & Coastline',
            href: '/uae-experiences/ras-al-khaimah',
          },
          {
            title: 'Fujairah',
            description: 'East Coast Escapes & Marine Adventures',
            href: '/uae-experiences/fujairah',
          },
          {
            title: 'Umm Al Quwain',
            description: 'Nature, Lagoons & Mangrove Trails',
            href: '/uae-experiences/umm-al-quwain',
          },
          {
            title: 'Ajman',
            description: 'Beaches, Calm Coastlines & Culture',
            href: '/uae-experiences/ajman',
          },
          {
            title: 'Day Trips',
            description: 'Full days from Dubai',
            href: '/uae-experiences/day-trips',
          },
          {
            title: 'Activities',
            description: 'Iconic UAE activities, expertly arranged',
            href: '/uae-experiences/activities',
          },
          {
            title: 'UAE Packages',
            description: 'Explore more of the UAE',
            href: '/uae-experiences/uae-packages',
          },
          {
            title: 'Attraction Tickets',
            description: 'UAE Attractions, Seamlessly Arranged',
            href: '/uae-experiences/attraction-tickets',
          },
        ],
      },
      {
        key: 'international-holidays',
        label: 'International Holidays',
        intro:
          'Discover international holiday packages, curated tours, and unforgettable travel experiences to destinations around the world.',
        overviewHref: '/international-holidays',
        featureImage: img(IMG.istanbul, 'International holidays', 700),
        items: [
          {
            title: 'Visa-Friendly Getaways',
            description: 'Travel Made Easy',
            href: '/international-holidays/easy-visa-destinations',
          },
          {
            title: 'Value Escapes',
            description: 'Exceptional Experiences, Great Value',
            href: '/international-holidays/budget-packages',
          },
          {
            title: 'Comfort Holidays',
            description: 'Comfort & Convenience Combined',
            href: '/international-holidays/midrange-packages',
          },
          {
            title: 'Luxury Journeys',
            description: 'Premium Travel, Expertly Arranged',
            href: '/international-holidays/premium-packages',
          },
          {
            title: 'Cruise Experiences',
            description: 'Discover More at Sea',
            href: '/international-holidays/cruises',
          },
          {
            title: 'Bespoke Itineraries',
            description: 'Tailor-Made Around Your Travel Style',
            href: '/international-holidays/bespoke-itineraries',
          },
        ],
      },
      {
        key: 'b2b-corporate',
        label: 'B2B & Corporate',
        intro:
          'A leading UAE Destination Management Company (DMC) providing corporate travel, MICE, group tours, incentive travel, and event management solutions across the UAE.',
        overviewHref: '/b2b-corporate',
        featureImage: img(IMG.conference, 'B2B & Corporate', 700),
        items: [
          {
            title: 'Destination Management',
            description: 'Trusted Local Partner',
            href: '/b2b-corporate/dmc-services',
          },
          {
            title: 'Transportation',
            description: 'Seamless Mobility Solutions',
            href: '/b2b-corporate/transportation-services',
          },
          {
            title: 'MICE & Events',
            description: 'Exceptional Business Experiences',
            href: '/b2b-corporate/mice',
          },
          {
            title: 'Visa Services',
            description: 'Expert Visa Assistance',
            href: '/b2b-corporate/visa-services',
          },
          {
            title: 'Corporate Travel',
            description: 'Travel Smarter, Work Better',
            href: '/b2b-corporate/corporate-travel',
          },
        ],
      },
    ],
  },
  footer: {
    logoPrimary: 'AB.',
    logoSecondary: 'TOURS',
    logoSubtext: 'UAE',
    description: 'A UAE Destination Management Company · Part of AB Group',
    address: '216 DBC Building, Al Khabaisi, Deira, Dubai, United Arab Emirates',
    phone: '+971 4 585 7184',
    email: 'uae@ab.tours',
    columns: [
      {
        title: 'About Us',
        links: [
          { label: 'Company Profile', href: '/about/company-profile' },
          { label: 'Why AB Tours', href: '/about/why-ab-tours' },
          { label: 'Strategic Partners', href: '/about/strategic-partners' },
          { label: 'Testimonials', href: '/about/testimonials' },
        ],
      },
      {
        title: 'B2B & Corporate',
        links: [
          { label: 'Destination Management', href: '/b2b-corporate/dmc-services' },
          { label: 'Transportation', href: '/b2b-corporate/transportation-services' },
          { label: 'MICE & Events', href: '/b2b-corporate/mice' },
          { label: 'Visa Services', href: '/b2b-corporate/visa-services' },
          { label: 'Corporate Travel', href: '/b2b-corporate/corporate-travel' },
        ],
      },
      {
        title: 'Resources',
        links: [
          { label: 'Travel Guides', href: '/resources/travel-guides' },
          { label: 'Blog', href: '/resources/blog' },
          { label: 'FAQs', href: '/resources/faqs' },
        ],
      },
      {
        title: 'Contact',
        links: [
          { label: 'Request a Quote', href: '/contact/request-a-quote' },
          { label: 'Consultation Requests', href: '/contact/consultation-request' },
          { label: 'Partner Enquiries', href: '/contact/partner-enquiries' },
        ],
      },
    ],
    copyright: '© AB Tours UAE · Part of AB Group',
    licenceNumbers: 'Licence: 1069637',
    legalLinks: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms', href: '/terms' },
    ],
  },
  whatsapp: {
    number: '+971 4 585 7184',
    smallLabel: 'Need help?',
    label: 'Chat with us',
  },
  replyTimeText: 'Our team will review your request and connect with you shortly.',
  contactDetails: {
    office: '216 DBC Building, Al Khabaisi, Deira, Dubai, United Arab Emirates',
    phone: '+971 4 585 7184',
    whatsapp: '+971 4 585 7184',
    email: 'uae@ab.tours',
  },
  quotePlannerOptions: [
    { label: 'UAE experience', image: img(IMG.desert, 'UAE experience', 500) },
    { label: 'UAE package', image: img(IMG.mosque, 'UAE package', 500) },
    { label: 'Attraction tickets', image: img(IMG.frame, 'Attraction tickets', 500) },
    { label: 'International holiday', image: img(IMG.istanbul, 'International holiday', 500) },
    { label: 'Cruise', image: img(IMG.cruise, 'Cruise', 500) },
    { label: 'Corporate or MICE', image: img(IMG.conference, 'Corporate or MICE', 500) },
  ],
  consultationFormOptions: {
    topics: [
      'UAE experience',
      'International holiday',
      'Bespoke itinerary',
      'Corporate / MICE',
    ],
    channels: ['WhatsApp call', 'Phone call', 'Video call'],
    times: ['Morning', 'Afternoon', 'Evening'],
  },
  partnerFormOptions: {
    partnerTypes: [
      'Travel agency / tour operator',
      'Hotel or attraction',
      'Corporate client',
      'Other supplier',
    ],
    interests: [
      'DMC services',
      'Transportation',
      'MICE',
      'Visa services',
      'Corporate travel',
    ],
  },
  notFound: {
    title: 'Page not found',
    lead: 'The page you are looking for is not available. Choose one of the sections below to continue.',
  },
}

export const overviewPages: Record<string, StaticOverviewPage> = {
  'uae-experiences': {
    key: 'uae-experiences',
    title: 'UAE Experiences',
    lead: 'Discover the UAE through handpicked experiences, day tours, multi-city itineraries, and attraction tickets, all managed by our dedicated UAE team.',
    heroImage: img(IMG.desert, 'UAE Experiences', 1800),
    heroVideoUrl: V('37412322/15845259_1280_720_60fps'),
    crumbs: [{ label: 'Home', href: '/' }, { label: 'UAE Experiences' }],
    cards: [
      { eyebrow: 'UAE Experiences', title: 'Dubai', description: 'Iconic City, Souks, & Desert Experiences', href: '/uae-experiences/dubai' },
      { eyebrow: 'UAE Experiences', title: 'Abu Dhabi', description: 'Culture, Heritage & Capital Highlights', href: '/uae-experiences/abu-dhabi' },
      { eyebrow: 'UAE Experiences', title: 'Sharjah', description: 'Arts, Heritage & Museums', href: '/uae-experiences/sharjah' },
      { eyebrow: 'UAE Experiences', title: 'Ras Al Khaimah', description: 'Mountains, Adventure & Coastline', href: '/uae-experiences/ras-al-khaimah' },
      { eyebrow: 'UAE Experiences', title: 'Fujairah', description: 'East Coast Escapes & Marine Adventures', href: '/uae-experiences/fujairah' },
      { eyebrow: 'UAE Experiences', title: 'Umm Al Quwain', description: 'Nature, Lagoons & Mangrove Trails', href: '/uae-experiences/umm-al-quwain' },
      { eyebrow: 'UAE Experiences', title: 'Ajman', description: 'Beaches, Calm Coastlines & Culture', href: '/uae-experiences/ajman' },
      { eyebrow: 'UAE Experiences', title: 'Day Trips', description: 'Curated UAE Experiences', href: '/uae-experiences/day-trips' },
      { eyebrow: 'UAE Experiences', title: 'Activities', description: 'Iconic UAE activities, expertly arranged', href: '/uae-experiences/activities' },
      { eyebrow: 'UAE Experiences', title: 'Multi-City Packages', description: 'Discover More Than One Emirate', href: '/uae-experiences/uae-packages' },
      { eyebrow: 'UAE Experiences', title: 'Attraction Tickets', description: 'UAE Attractions, Seamlessly Arranged', href: '/uae-experiences/attraction-tickets' },
    ],
  },
  'international-holidays': {
    key: 'international-holidays',
    title: 'International Holidays',
    lead: 'Discover international holiday packages, curated tours, and unforgettable travel experiences to destinations around the world.',
    heroImage: img(IMG.istanbul, 'International Holidays', 1800),
    heroVideoUrl: V('20760797/20760797-hd_1280_720_50fps'),
    crumbs: [{ label: 'Home', href: '/' }, { label: 'International Holidays' }],
    cards: [
      { eyebrow: 'International Holidays', title: 'Easy Visa Getaways', description: 'Travel Made Easy', href: '/international-holidays/easy-visa-destinations' },
      { eyebrow: 'International Holidays', title: 'Value Escapes', description: 'Affordable Experiences', href: '/international-holidays/budget-packages' },
      { eyebrow: 'International Holidays', title: 'Comfort Holidays', description: 'Seamless Getaways', href: '/international-holidays/midrange-packages' },
      { eyebrow: 'International Holidays', title: 'Premium Journeys', description: 'Exclusively Curated', href: '/international-holidays/premium-packages' },
      { eyebrow: 'International Holidays', title: 'Cruise Experiences', description: 'Discover More at Sea', href: '/international-holidays/cruises' },
      { eyebrow: 'International Holidays', title: 'Bespoke Itineraries', description: 'Tailor-Made Around Your Travel Style', href: '/international-holidays/bespoke-itineraries' },
    ],
  },
  'b2b-corporate': {
    key: 'b2b-corporate',
    title: 'B2B & Corporate',
    lead: 'A leading UAE Destination Management Company (DMC) providing corporate travel, MICE, group tours, incentive travel, and event management solutions across the UAE.',
    heroImage: img(IMG.conference, 'B2B & Corporate', 1800),
    crumbs: [{ label: 'Home', href: '/' }, { label: 'B2B & Corporate' }],
    cards: [
      { eyebrow: 'B2B & Corporate', title: 'DMC Services', description: 'Ground Handling Solutions for Travel Partners', href: '/b2b-corporate/dmc-services' },
      { eyebrow: 'B2B & Corporate', title: 'Transportation & Chauffeur Services', description: 'Seamless Mobility Solutions', href: '/b2b-corporate/transportation-services' },
      { eyebrow: 'B2B & Corporate', title: 'MICE', description: 'Meetings, Incentives, Conferences, & Events', href: '/b2b-corporate/mice' },
      { eyebrow: 'B2B & Corporate', title: 'Visa Services', description: 'Expert Visa Assistance', href: '/b2b-corporate/visa-services' },
      { eyebrow: 'B2B & Corporate', title: 'Corporate Travel', description: 'End-to-end business travel', href: '/b2b-corporate/corporate-travel' },
    ],
  },
  about: {
    key: 'about',
    title: 'About Us',
    lead: 'AB Tours UAE is the destination management company of AB Group.',
    heroImage: img(IMG.coffee, 'About Us', 1800),
    crumbs: [{ label: 'Home', href: '/' }, { label: 'About Us' }],
    cards: [
      {
        eyebrow: 'About Us',
        title: 'Company Profile',
        description: 'Who we are',
        href: '/about/company-profile',
      },
      {
        eyebrow: 'About Us',
        title: 'Why AB Tours',
        description: 'What makes us different',
        href: '/about/why-ab-tours',
      },
      {
        eyebrow: 'About Us',
        title: 'Strategic Partners',
        description: 'Who we work with',
        href: '/about/strategic-partners',
      },
      {
        eyebrow: 'About Us',
        title: 'Testimonials',
        description: 'What guests say',
        href: '/about/testimonials',
      },
    ],
  },
  resources: {
    key: 'resources',
    title: 'Resources',
    lead: 'Guides, stories and answers to help you plan.',
    heroImage: img(IMG.map, 'Resources', 1800),
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Resources' }],
    cards: [
      {
        eyebrow: 'Resources',
        title: 'Travel Guides',
        description: 'Plan with confidence',
        href: '/resources/travel-guides',
      },
      {
        eyebrow: 'Resources',
        title: 'Blog',
        description: 'Stories from the team',
        href: '/resources/blog',
      },
      {
        eyebrow: 'Resources',
        title: 'FAQs',
        description: 'Quick answers',
        href: '/resources/faqs',
      },
    ],
  },
}
