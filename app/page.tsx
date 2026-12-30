"use client";
import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { CollectionGrid } from "@/components/CollectionGrid";
import { DetailDialog, type DialogContent } from "@/components/DetailDialog";
import type { Collection } from "@/lib/catalog";

const STORAGE_KEY = "zimsy";
export default function Home() {
  const [favourites, setFavourites] = useState<number[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [dialog, setDialog] = useState<DialogContent | null>(null);

  useEffect(() => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(stored)) setFavourites([...new Set(stored.filter((id): id is number => Number.isInteger(id) && id >= 0 && id <= 2))]);
    } catch { /* Unavailable or invalid browser storage should not block browsing. */ }
    setHydrated(true);
  }, []);
  useEffect(() => {
    if (hydrated) try { localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites)); } catch { /* Keep session state. */ }
  }, [favourites, hydrated]);

  const toggle = (id: number) => setFavourites(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id]);
  const openCollection = (item: Collection) => setDialog({ kind: "collection", item });
  const openStory = () => setDialog({ kind: "story" });

  return <div className="site-shell">
    <Header savedCount={favourites.length} onSaved={() => setDialog({ kind: "saved" })} onStory={openStory}/>
    <main>
      <Hero favourites={favourites} onToggle={toggle} onCollection={openCollection} onStory={openStory}/>
      <CollectionGrid favourites={favourites} onToggle={toggle} onCollection={openCollection}/>
    </main>
    <footer><a className="footer-brand" href="#">zimsy.</a><span>Handmade in Goa, India</span><a href="#">Back to top</a></footer>
    <DetailDialog content={dialog} favourites={favourites} onClose={() => setDialog(null)} onToggle={toggle} onCollection={openCollection}/>
  </div>;
}
