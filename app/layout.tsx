import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mrdotcom.vercel.app"),

  title: {
    default: "Muazu Ibrahim Ahmad | Cybersecurity Practitioner",
    template: "%s | Muazu Ibrahim Ahmad",
  },

  description:
    "Portfolio of Muazu Ibrahim Ahmad (Mr.com), a Cybersecurity Practitioner and Full-Stack Developer specializing in web application security, vulnerability assessment, endpoint security, API security, and secure software development.",

  keywords: [
    "Muazu Ibrahim Ahmad",
    "Mr.com",
    "MrDotComSec",
    "Cybersecurity Practitioner",
    "Web Application Security",
    "Vulnerability Assessment",
    "Endpoint Security",
    "API Security",
    "Network Security",
    "Linux Security",
    "Full Stack Developer",
    "Laravel Developer",
    "Next.js Developer",
    "React Developer",
    "Gombe State",
    "Nigeria",
  ],

  authors: [
    {
      name: "Muazu Ibrahim Ahmad",
      url: "https://mrdotcom.vercel.app",
    },
  ],

  creator: "Muazu Ibrahim Ahmad",
  publisher: "Muazu Ibrahim Ahmad",

  openGraph: {
    type: "website",
    url: "https://mrdotcom.vercel.app",
    title: "Muazu Ibrahim Ahmad | Cybersecurity Practitioner",
    description:
      "Cybersecurity Practitioner and Full-Stack Developer focused on web application security, vulnerability assessment, endpoint security, API security, and secure software development.",
    images: [
      {
        url: "https://mrdotcom.vercel.app/me.jpg",
        width: 1200,
        height: 630,
        alt: "Muazu Ibrahim Ahmad",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Muazu Ibrahim Ahmad | Cybersecurity Practitioner",
    description:
      "Cybersecurity Practitioner and Full-Stack Developer focused on secure systems, web security, and vulnerability assessment.",
    images: ["https://mrdotcom.vercel.app/me.jpg"],
  },

  verification: {
    google: "ELuE_1kk5vjTYwwrtjks-aVBFX7bgIWZMpeHx_FMb90",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Muazu Ibrahim Ahmad",
    alternateName: ["Mr.com", "MrDotComSec"],
    url: "https://mrdotcom.vercel.app",
    image: "https://mrdotcom.vercel.app/me.jpg",
    email: "mailto:muazu0024@gmail.com",
    telephone: "+2348129822382",

    jobTitle: "Cybersecurity Practitioner & Full-Stack Developer",

    description:
      "Cybersecurity Practitioner and Full-Stack Developer specializing in web application security, vulnerability assessment, endpoint security, API security, network security, and secure software development.",

    address: {
      "@type": "PostalAddress",
      addressLocality: "Gombe",
      addressCountry: "Nigeria",
    },

    sameAs: [
      "https://www.linkedin.com/in/mrdotcom/",
      "https://github.com/MrDotComSec",
    ],

    worksFor: {
      "@type": "Organization",
      name: "Human Capital Managers",
    },

    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Nigerian Army University Biu",
    },

    knowsAbout: [
      "Cybersecurity",
      "Web Application Security",
      "Vulnerability Assessment",
      "Endpoint Security",
      "API Security",
      "Network Security",
      "Linux Administration",
      "Secure Software Development",
      "Laravel",
      "PHP",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Ethical Hacking",
    ],
  };

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Script
          id="person-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}