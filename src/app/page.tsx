"use client";

import React, { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/landing/Hero";
import AuditModal from "@/components/ui/AuditModal";
import HandleEverything from "@/components/landing/HandleEverything";
import HowItWorks from "@/components/landing/HowItWorks";
import Comparison from "@/components/landing/Comparison";
import Features from "@/components/landing/Features";
import TemplatesPreview from "@/components/landing/TemplatesPreview";
import Pricing from "@/components/landing/Pricing";
import Testimonials from "@/components/landing/Testimonials";
import FAQ from "@/components/landing/FAQ";
import CTA from "@/components/landing/CTA";

export default function HomePage() {
  const [auditOpen, setAuditOpen] = useState(false);

  return (
    <>
      <Header onAuditClick={() => setAuditOpen(true)} />
      <main>
        <Hero onAuditClick={() => setAuditOpen(true)} />
        <HandleEverything />
        <HowItWorks />
        <Features />
        <TemplatesPreview />
        <Comparison />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <AuditModal open={auditOpen} onClose={() => setAuditOpen(false)} />
    </>
  );
}
