import { redirect } from "next/navigation";

export default function TourDetailRedirectPage({
  params,
}: {
  params: { slug: string };
}) {
  redirect(`/holidays/${params.slug}`);
}
