import type { Metadata } from "next";

/* The contact page is a client component for the form state, so it cannot
   export metadata itself — without this it inherited the site default title. */
export const metadata: Metadata = {
  // The root template appends "| Alpha Consultant" — do not repeat the brand.
  title: "Contact",
  description:
    "Discuss an insurance, risk, actuarial or regulatory requirement with Alpha Consultant. Based at 139 Cecil Street, Singapore, serving clients across Asia Pacific.",
  alternates: { canonical: "/contact/" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
