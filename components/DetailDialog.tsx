"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { collections, type Collection } from "@/lib/catalog";
import { Heart } from "./Icons";

export type DialogContent = { kind: "collection"; item: Collection } | { kind: "story" } | { kind: "saved" };
type Props = { content: DialogContent | null; favourites: number[]; onClose: () => void; onToggle: (id: number) => void; onCollection: (item: Collection) => void };

export function DetailDialog({ content, favourites, onClose, onToggle, onCollection }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (content && !dialog.open) dialog.showModal();
    if (!content && dialog.open) dialog.close();
  }, [content]);

  return <dialog ref={ref} onClose={onClose} onClick={event => { if (event.target === event.currentTarget) onClose(); }} aria-labelledby="dialog-title" className="detail-dialog">
    {content && <div className="dialog-inner">
      <button className="round-button dialog-close" aria-label="Close" onClick={onClose}>×</button>
      {content.kind === "collection" && <>
        <div className="dialog-photo"><Image src={content.item.image} alt={content.item.alt} fill sizes="450px"/></div>
        <h2 id="dialog-title">{content.item.name}</h2><p>{content.item.description}</p>
        <button className="pill pill-primary" onClick={() => onToggle(content.item.id)}><Heart filled={favourites.includes(content.item.id)}/>{favourites.includes(content.item.id) ? "Remove from saved" : "Save to favourites"}</button>
      </>}
      {content.kind === "story" && <>
        <div className="dialog-photo"><Image src="/images/craft.webp" alt="Handcrafting flowers" fill sizes="450px"/></div>
        <h2 id="dialog-title">Behind the craft</h2><p>At Zimsy, we make small gifts by hand in Goa. With care in every detail, little things become meaningful keepsakes.</p>
        <a className="pill pill-primary" href="#collection" onClick={onClose}>Explore collection</a>
      </>}
      {content.kind === "saved" && <>
        <h2 id="dialog-title">Saved favourites</h2>
        {favourites.length ? <ul className="saved-list">{collections.filter(c => favourites.includes(c.id)).map(item => <li key={item.id}>
          <button className="saved-item" onClick={() => onCollection(item)}><Image src={item.image} alt="" width={64} height={64}/><span>{item.name}</span></button>
          <button className="round-button" aria-label={`Remove ${item.name}`} onClick={() => onToggle(item.id)}><Heart filled/></button>
        </li>)}</ul> : <><p>Save the little things you love by tapping a heart.</p><a className="pill pill-primary" href="#collection" onClick={onClose}>Explore collection</a></>}
      </>}
    </div>}
  </dialog>;
}
