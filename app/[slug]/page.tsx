import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS, SITE } from "@/lib/config";
import { ProjectPage } from "@/components/project-page";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.id === slug);
  if (!p) return {};
  return {
    title: `${p.metaTitle} | ${SITE.brand}`,
    description: p.metaDesc,
    alternates: { canonical: `/${p.id}/` },
    openGraph: { title: p.metaTitle, description: p.metaDesc, images: [p.img], locale: "ar_EG", type: "website", siteName: SITE.brand },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.id === slug);
  if (!p) notFound();
  return <ProjectPage p={p} />;
}
