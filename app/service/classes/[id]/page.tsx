"use client";

import ClassDetailCard from "@/app/components/aboutSections/classesSections/ClassDetailCard";
import { useParams } from "next/navigation";
import React from "react";

export default function ClassDetail() {
  const params = useParams();
  const id = params?.id ? Number(params.id) : NaN;

  if (isNaN(id)) {
    return <div className="text-white p-8">Invalid class ID.</div>;
  }

  return <ClassDetailCard id={id} />;
}
