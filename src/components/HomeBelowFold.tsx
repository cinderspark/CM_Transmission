"use client";

import SectionSkeleton from "@/components/SectionSkeleton";
import nextDynamic from "next/dynamic";

const ServiceCatalog = nextDynamic(() => import("@/components/ServiceCatalog"), {
  loading: () => (
    <SectionSkeleton
      className="mx-auto min-h-[900px] max-w-7xl"
      label="Loading services"
    />
  ),
});

const InteractiveQuote = nextDynamic(
  () => import("@/components/InteractiveQuote"),
  {
    ssr: false,
    loading: () => (
      <SectionSkeleton
        className="mx-auto h-[520px] max-w-7xl"
        label="Loading quote tool"
      />
    ),
  }
);

const BookingForm = nextDynamic(() => import("@/components/BookingForm"), {
  ssr: false,
  loading: () => (
    <SectionSkeleton
      className="mx-auto h-[640px] max-w-3xl"
      label="Loading booking form"
    />
  ),
});

export default function HomeBelowFold() {
  return (
    <>
      <ServiceCatalog />
      <InteractiveQuote />
      <BookingForm />
    </>
  );
}
