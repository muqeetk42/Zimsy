import Image from "next/image";
import { collections, type Collection } from "@/lib/catalog";
import { Heart } from "./Icons";
type Props = { favourites: number[]; onToggle: (id: number) => void; onCollection: (item: Collection) => void };
export function CollectionGrid({ favourites, onToggle, onCollection }: Props) {
  return (
    <section id="collection" className="collection-section">
      <div className="section-heading"><h2>Little things, lasting joy.</h2><p>Explore the collection</p></div>
      <div className="collection-grid">
        {collections.map(item => <article className="collection-card" key={item.id}>
          <div className="collection-image">
            <button className="image-hit" aria-label={`Explore ${item.name}`} onClick={() => onCollection(item)}><Image src={item.image} alt={item.alt} fill sizes="(max-width: 600px) 45vw, 32vw"/></button>
            <button className="round-button floating-save" aria-label={`${favourites.includes(item.id) ? "Remove" : "Save"} ${item.name}`} aria-pressed={favourites.includes(item.id)} onClick={() => onToggle(item.id)}><Heart filled={favourites.includes(item.id)}/></button>
          </div>
          <button className="collection-title" onClick={() => onCollection(item)}>{item.name}</button>
        </article>)}
      </div>
    </section>
  );
}
