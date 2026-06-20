import type { Metadata } from "next";
import { Source_Serif_4, Inter } from "next/font/google";
import "./globals.css";
import { business, fullAddress } from "@/lib/business";

const serif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const description =
  "Singhal Spine & Fracture Centre in Rohini, Delhi. Dr. Raj Kumar, M.S. (Ortho), is a senior orthopaedic and spine surgeon who listens first and treats surgery as the last option, not the first. Spine care, fracture management and a calm second opinion before you agree to an operation.";

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: {
    default:
      "Singhal Spine & Fracture Centre — Dr. Raj Kumar, Spine & Orthopaedic Surgeon in Rohini, Delhi",
    template: "%s · Singhal Spine & Fracture Centre",
  },
  description,
  keywords: [
    "Singhal Spine & Fracture Centre",
    "Dr. Raj Kumar orthopaedic surgeon",
    "spine surgeon Rohini Delhi",
    "second opinion spine surgery Delhi",
    "slipped disc treatment Rohini",
    "fracture treatment Rohini Delhi",
    "back pain doctor Rohini",
    "orthopaedic clinic Sector 7 Rohini",
  ],
  authors: [{ name: business.doctor }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: business.url,
    siteName: business.name,
    title:
      "Singhal Spine & Fracture Centre — A second opinion before you agree to surgery",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Singhal Spine & Fracture Centre — Rohini, Delhi",
    description,
  },
  robots: { index: true, follow: true },
};

const address = {
  "@type": "PostalAddress",
  streetAddress: `${business.address.line1}, ${business.address.line2}`,
  addressLocality: business.address.city,
  addressRegion: business.address.region,
  postalCode: business.address.postalCode,
  addressCountry: business.address.country,
};

// Two daily shifts, Monday to Saturday (§ technical requirements).
const openingHours = business.hours.shifts.map((_, i) => ({
  "@type": "OpeningHoursSpecification",
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  opens: i === 0 ? "10:00" : "18:00",
  closes: i === 0 ? "12:00" : "21:00",
}));

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["MedicalClinic", "MedicalBusiness"],
      "@id": `${business.url}/#clinic`,
      name: business.name,
      description,
      url: business.url,
      telephone: business.primaryTel,
      address,
      geo: {
        "@type": "GeoCoordinates",
        latitude: business.geo.latitude,
        longitude: business.geo.longitude,
      },
      openingHoursSpecification: openingHours,
      medicalSpecialty: ["Orthopedic", "PhysicalTherapy"],
      availableService: [
        { "@type": "MedicalProcedure", name: "Spine consultation" },
        { "@type": "MedicalProcedure", name: "Slipped disc assessment" },
        { "@type": "MedicalProcedure", name: "Back and neck pain treatment" },
        { "@type": "MedicalProcedure", name: "Fracture assessment and casting" },
        { "@type": "MedicalProcedure", name: "Fracture treatment and follow up" },
        { "@type": "MedicalProcedure", name: "Joint pain and sports injury care" },
        { "@type": "MedicalProcedure", name: "Orthopaedic second opinion" },
      ],
    },
    {
      "@type": "Physician",
      "@id": `${business.url}/#physician`,
      name: business.doctor,
      honorificPrefix: "Dr.",
      jobTitle: business.role,
      description: `${business.qualifications}, ${business.role}. Decades of experience in spine problems and fractures, treating surgery as a last resort.`,
      medicalSpecialty: "Orthopedic",
      telephone: business.primaryTel,
      worksFor: { "@id": `${business.url}/#clinic` },
      address,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <head>
        <meta name="format-detection" content="telephone=yes" />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${serif.variable} ${sans.variable} bg-paper font-body text-ink antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
