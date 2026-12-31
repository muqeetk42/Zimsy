"use client";
import { useState } from "react";
import Image from "next/image";
import { collections, type Collection } from "@/lib/catalog";
import { Chevron, Heart } from "./Icons";

type Props = { favourites: number[]; onToggle: (id: number) => void; onCollection: (item: Collection) => void; onStory: () => void };

export function Hero({ favourites, onToggle, onCollection, onStory }: Props) {
  const [active, setActive] = useState(0);
  const collection = collections[active];
  const next = (direction: number) => setActive(i => (i + direction + collections.length) % collections.length);
  return (
    <section className="hero-grid" aria-label="Discover Zimsy">
      <div className="hero-intro">
        <div className="hero-copy">
          <div className="eyebrow"><span/>Handmade in Goa</div>
          <h1>For life’s<br/><em>little extras.</em></h1>
          <p>Thoughtfully handcrafted little things for the people and moments that matter.</p>
        </div>
        <div className="hero-actions">
          <a className="pill pill-primary" href="#collection">Explore collection</a>
          <button className="text-action" onClick={onStory}>Our story</button>
        </div>
      </div>

      <div className="showcase image-panel">
        <button className="showcase-image image-hit" onClick={() => onCollection(collection)} aria-label={`Explore ${collection.name}`}>
          <Image key={collection.id} src={collection.image} alt={collection.alt} fill priority sizes="(max-width: 900px) 58vw, 52vw" className="showcase-photo"/>
        </button>
        <button className="round-button floating-save" aria-label={favourites.includes(collection.id) ? "Remove featured collection from favourites" : "Save featured collection"} aria-pressed={favourites.includes(collection.id)} onClick={() => onToggle(collection.id)}>
          <Heart filled={favourites.includes(collection.id)}/>
        </button>
        <div className="showcase-dock">
          <button className="dock-title" onClick={() => onCollection(collection)}>{collection.name}</button>
          <div className="carousel-controls">
            <button className="round-button" aria-label="Previous collection" onClick={() => next(-1)}><Chevron direction="left"/></button>
            <button className="round-button" aria-label="Next collection" onClick={() => next(1)}><Chevron direction="right"/></button>
          </div>
        </div>
      </div>

      <button className="craft-panel image-panel" onClick={onStory}>
        <Image src="/images/craft.webp" alt="Hands making a pink chenille flower" fill sizes="(max-width: 900px) 40vw, 57vw" className="craft-photo"/>
        <span className="craft-caption"><span className="mini-flower" aria-hidden="true">✳</span><span>Behind the craft</span></span>
      </button>

      <button className="feature-panel" onClick={() => onCollection(collections[1])}>
        <span className="feature-copy"><span className="feature-label">Little treasures</span><strong>Made to<br/>make you smile.</strong><span className="feature-link">Explore keychains</span></span>
        <span className="feature-image"><Image src="/images/keychains.webp" alt="Daisy keychain" fill sizes="(max-width: 900px) 40vw, 190px"/></span>
        <span className="feature-mobile-title">Explore keychains</span>
      </button>
    </section>
  );
}
