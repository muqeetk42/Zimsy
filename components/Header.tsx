import { Flower, Heart } from "./Icons";
type Props = { savedCount: number; onSaved: () => void; onStory: () => void };
export function Header({ savedCount, onSaved, onStory }: Props) {
  return (
    <header className="site-header">
      <a className="brand" href="#" aria-label="Zimsy home"><Flower/>zimsy<span>.</span></a>
      <nav aria-label="Main navigation">
        <a href="#collection">Collection</a>
        <button onClick={onStory}>Our story</button>
      </nav>
      <button className="saved-trigger" onClick={onSaved} aria-label={`Saved favourites, ${savedCount} items`}><Heart/><span>Saved</span><span className="saved-count">{savedCount}</span></button>
    </header>
  );
}
