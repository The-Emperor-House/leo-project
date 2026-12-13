import { getPublishedRoomCards } from "@/lib/rooms";
import HomeClient from "./HomeClient";

// Reads the DB on every request — never prerender at build time (no DATABASE_URL in CI).
export const dynamic = "force-dynamic";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <HomeClient rooms={await getPublishedRoomCards(locale)} />;
}
