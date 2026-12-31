import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCousinBySlug, getCousinSlugs, SITE_CONFIG } from "@/lib/config";
import CelebrationExperience from "@/components/CelebrationExperience";

export function generateStaticParams() {
  return getCousinSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cousin = getCousinBySlug(slug);
  if (!cousin) {
    return { title: `Happy New Year ${SITE_CONFIG.year}` };
  }
  return {
    title: `Happy New Year ${SITE_CONFIG.year}, ${cousin.name}!`,
    description: `A joyful, animated New Year ${SITE_CONFIG.year} festival welcome crafted for ${cousin.name} with wishes from ${cousin.from}.`,
  };
}

export default async function CousinPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cousin = getCousinBySlug(slug);

  if (!cousin) {
    notFound();
  }

  return <CelebrationExperience cousin={cousin} year={SITE_CONFIG.year} />;
}
