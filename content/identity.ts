type Identity = {
  givenName: string;
  familyName: string;
  description: string;
  photo: { src: string; alt: string };
  signature: { src: string; width: number; height: number } | null;
  email: string;
  portfolioUrl: string | null;
  linkedInUrl: string;
  instagramUrl: string;
  instagramOrganizations: readonly { name: string; handle: string; url: string }[];
  weChatId: string;
  websiteUrl: string | null;
  vCard: {
    includePhoto: boolean;
    photoSrc?: string;
    city: string;
    region: string;
    country: string;
    phoneNumber: string | null;
    lineUrl: string | null;
  };
  wordWall: readonly (readonly string[])[];
};

export const identity: Identity = {
  givenName: "Jaden",
  familyName: "Jirasevijinda",
  description: "Jaden Jirasevijinda’s digital business card. Save my contact information and find my portfolio, LinkedIn, email, and Instagram.",
  photo: {
    src: "/media/profile-sunglasses.jpg",
    alt: "Jaden smiling in mirrored sunglasses",
  },
  signature: { src: "/media/jaden-signature.png", width: 1655, height: 950 },
  email: "jadenjirasevijinda@gmail.com",
  portfolioUrl: "https://jadenjirasevijinda.notion.site/Hi-I-m-Jaden-43f8f6d7e39e804bbab1f5b281ef0959",
  linkedInUrl: "https://www.linkedin.com/in/jadenjirasevijinda",
  instagramUrl: "https://www.instagram.com/thereal_jasian",
  instagramOrganizations: [
    { name: "Green Engineering Academy", handle: "@lhsgea", url: "https://www.instagram.com/lhsgea/" },
    { name: "Pillars of Tech", handle: "@thepillarsoftech", url: "https://www.instagram.com/thepillarsoftech/" },
  ],
  weChatId: "the_realjasian",
  // TODO: Set the permanent public homepage URL here or configure SITE_URL on Vercel.
  websiteUrl: null,
  vCard: {
    includePhoto: true,
    photoSrc: "/media/contact-photo.jpg",
    city: "Livermore",
    region: "CA",
    country: "United States",
    phoneNumber: "+14157354077",
    lineUrl: "https://line.me/ti/p/kZacZfovMx",
  },
  wordWall: [
    ["GEA President", "Certified Revit User"],
    ["3D Printing", "Photography"],
    ["Public Speaking", "Fusion 360"],
    ["Videography", "Thai · English · Chinese"],
  ],
};

export const fullName = `${identity.givenName} ${identity.familyName}`;
export const contactCardPath = "/jaden-jirasevijinda.vcf";
