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
  instagramOrganizations: readonly { name: string; role: string; url: string }[];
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
    { name: "Green Engineering Academy", role: "President", url: "https://www.instagram.com/lhsgea/" },
    { name: "Pillars of Tech", role: "Vice President", url: "https://www.instagram.com/thepillarsoftech/" },
  ],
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
    ["Certified Revit User", "Content Creation", "Green Engineering Academy", "President", "3D Printing", "DaVinci Resolve"],
    ["Site Planning", "Fusion 360", "Networking", "Public Speaking", "Photography", "Soldering"],
    ["Engineering Design", "Social Media Manager", "Architectural Visualization", "Notion", "Pillars of Tech", "Architectural Design"],
    ["Business Consultant", "Prototyping", "Cura", "Vice President", "Web Development", "Event Management"],
    ["Arduino", "Sustainability", "Live Production", "Videography", "Organizational Leadership", "Community Outreach"],
    ["CAD & 3D Modeling", "IT Infrastructure", "Environmental Engineer", "Branding", "Twinmotion"],
    ["OctoPrint", "WeDrink U-Thong", "Lead Designer", "Workflow Automation", "Project Management", "Online Marketing"],
    ["Thai", "English", "Chinese", "Spanish | Elementary", "PADI Junior Open Water", "Drone Piloting (TRUST)"],
  ],
};

export const fullName = `${identity.givenName} ${identity.familyName}`;
export const contactCardPath = "/jaden-jirasevijinda.vcf";
