// app/classes/[id]/page.tsx
"use client";
import ClassDetailCard from "@/app/components/About/classes/classdetail/ClassDetailCard";
import { useParams } from "next/navigation"; // Optional for client-side
import React from "react";
interface PageProps {
  params: { id: string };
}

export default function ClassDetail() {
  const { id } = useParams<PageProps["params"]>();
  return <ClassDetailCard id={Number(id)} />;
}
