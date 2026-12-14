import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import dbConnect from "@/lib/mongodb";
import GeneralSettings from "@/models/GeneralSettings";
import Skill from "@/models/Skill";
import Project from "@/models/Project";
import "./globals.css";

const getShortMetadata = (
  value: string | null | undefined,
  fallback: string,
  maxLength: number
) => {
  const trimmed = value?.trim();
  return trimmed && trimmed.length <= maxLength ? trimmed : fallback;
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  await dbConnect();
  
  const seoData = {
    title: "Mitan Tank | Full Stack Developer Portfolio",
    description: "Mitan Tank is a Full Stack Developer specializing in React, Next.js, and JavaScript. Explore projects, technical skills, and web application experience.",
    keywords: [
      "Mitan Tank",
      "Portfolio",
      "React Developer",
      "Next.js Developer",
      "Frontend Developer",
      "Full Stack Developer",
      "JavaScript Developer",
      "Freelancer",
      "Tailwind CSS",
      "TypeScript",
      "Web Developer India",
    ],
    openGraphTitle: "Mitan Tank | Full Stack Developer",
    openGraphDescription: "Explore Mitan Tank's portfolio of React and Next.js projects, technical skills, and full-stack development experience.",
    twitterTitle: "Mitan Tank | Full Stack Developer",
    twitterDescription: "Explore Mitan Tank's portfolio, projects, and technical skills in React, Next.js, and JavaScript.",
  };

  try {
    const settings = await GeneralSettings.findOne({});
    if (settings?.seo) {
      seoData.title = getShortMetadata(settings.seo.title, seoData.title, 60);
      seoData.description = getShortMetadata(settings.seo.description, seoData.description, 160);
      if (settings.seo.keywords && settings.seo.keywords.length > 0) seoData.keywords = settings.seo.keywords;
      seoData.openGraphTitle = getShortMetadata(settings.seo.openGraphTitle, seoData.openGraphTitle, 60);
      seoData.openGraphDescription = getShortMetadata(settings.seo.openGraphDescription, seoData.openGraphDescription, 160);
      seoData.twitterTitle = getShortMetadata(settings.seo.twitterTitle, seoData.twitterTitle, 60);
      seoData.twitterDescription = getShortMetadata(settings.seo.twitterDescription, seoData.twitterDescription, 160);
    }
    
    // Fetch dynamic keywords from skills and projects
    try {
      const skills = await Skill.find({}).select('category skills').lean();
      const projects = await Project.find({}).select('title techStack').lean();
      
      const dynamicKeywords = new Set<string>();
      
      skills.forEach(skill => {
        if (skill.category) dynamicKeywords.add(skill.category);
        if (Array.isArray(skill.skills)) skill.skills.forEach((s: string) => dynamicKeywords.add(s));
      });
      
      projects.forEach(project => {
        if (project.title) dynamicKeywords.add(project.title);
        if (Array.isArray(project.techStack)) project.techStack.forEach((t: string) => dynamicKeywords.add(t));
      });
      
      if (dynamicKeywords.size > 0) {
        seoData.keywords = Array.from(new Set([...seoData.keywords, ...Array.from(dynamicKeywords)]));
      }
    } catch (e) {
      console.error("Failed to fetch dynamic keywords", e);
    }
    
  } catch (error) {
    console.error("Failed to fetch SEO settings from DB:", error);
  }

  return {
    metadataBase: new URL("https://mitanportfolio.vercel.app"),
    title: seoData.title,
    description: seoData.description,
    keywords: seoData.keywords,
    authors: [{ name: "Mitan Tank" }],
    creator: "Mitan Tank",
    publisher: "Mitan Tank",
    category: "technology",
    applicationName: "Mitan Tank Portfolio",
    referrer: "origin-when-cross-origin",
    manifest: "/site.webmanifest",
    
    alternates: {
      canonical: "https://mitanportfolio.vercel.app",
    },
    
    icons: {
      icon: "/favicon.ico",
      shortcut: "/favicon.ico",
      apple: "/apple-touch-icon.png",
    },

    appleWebApp: {
      capable: true,
      title: "Mitan Tank Portfolio",
      statusBarStyle: "black-translucent",
    },

    openGraph: {
      type: "website",
      locale: "en_US",
      url: "/",
      title: seoData.openGraphTitle,
      description: seoData.openGraphDescription,
      siteName: "Mitan Tank Portfolio",
      images: [
        {
          url: "/projects/project1.webp",
          width: 1600,
          height: 828,
          alt: "Featured web project by Mitan Tank",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: seoData.twitterTitle,
      description: seoData.twitterDescription,
      creator: "@mitantank",
      images: ["/projects/project1.webp"],
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },

    verification: {
      google: '8fnLGkdVtcMdIb5oAcjpEgK1yyYUxpEHdzXOSMtRqyQ',
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

import { Providers } from "@/store/Provider";

import { Toaster } from "@/components/ui/sonner";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": "https://mitanportfolio.vercel.app/#person",
                  "name": "Mitan Tank",
                  "url": "https://mitanportfolio.vercel.app",
                  "jobTitle": "Full Stack Developer",
                  "sameAs": [
                    "https://github.com/Mitan11",
                    "https://linkedin.com/in/mitan-tank-986076247"
                  ]
                },
                {
                  "@type": "WebSite",
                  "@id": "https://mitanportfolio.vercel.app/#website",
                  "name": "Mitan Tank Portfolio",
                  "url": "https://mitanportfolio.vercel.app",
                  "publisher": {
                    "@id": "https://mitanportfolio.vercel.app/#person"
                  },
                  "inLanguage": "en-US"
                }
              ]
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Providers>
          {children}
        </Providers>
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
