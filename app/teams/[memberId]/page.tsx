import { notFound, redirect } from "next/navigation";

// Numeric legacy IDs follow the published team order. Name aliases use the
// existing profiles rather than creating biographies for placeholder pages.
const memberAnchors: Record<string, string> = {
  "1": "danu-wiyoto",
  danu: "danu-wiyoto",
  "danu-wiyoto": "danu-wiyoto",
  "2": "aldi-arya-putra-pebriana",
  aldi: "aldi-arya-putra-pebriana",
  "aldi-arya-putra-pebriana": "aldi-arya-putra-pebriana",
  agam: "agam-riandy",
  "agam-riandy": "agam-riandy",
  hazrul: "mohammad-hazrul-azwar",
  "mohammad-hazrul-azwar": "mohammad-hazrul-azwar",
  hamdan: "hamdan-hibatullah",
  "hamdan-hibatullah": "hamdan-hibatullah",
  miftah: "miftah-rafid-syahrial",
  "miftah-rafid-syahrial": "miftah-rafid-syahrial",
};

export default async function Member({ params }: { params: Promise<{ memberId: string }> }) {
  const { memberId } = await params;
  const anchor = Object.hasOwn(memberAnchors, memberId) ? memberAnchors[memberId] : undefined;
  if (!anchor) notFound();
  redirect(`/teams#${anchor}`);
}
