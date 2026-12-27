import './scroll-scene.css';

/** The page's last beat: K, Q and J build a card house as you reach the end. CSS scroll timeline only. */
export default function ScrollScene() {
  return (
    <div className="scroll-scene" aria-hidden="true">
      <div className="scroll-scene__stage">
        <span className="scroll-scene__ground" />
        <img
          className="scroll-scene__card scroll-scene__king"
          src="/sprites/scene-king-support.svg"
          width="64"
          height="64"
          alt=""
        />
        <img
          className="scroll-scene__card scroll-scene__jack"
          src="/sprites/scene-jack-support.svg"
          width="64"
          height="64"
          alt=""
        />
        <img
          className="scroll-scene__card scroll-scene__queen"
          src="/sprites/scene-queen-top.svg"
          width="64"
          height="64"
          alt=""
        />
        <img
          className="scroll-scene__helper"
          src="/sprites/buddy.svg"
          width="64"
          height="64"
          alt=""
        />
      </div>
      <noscript>
        <style>{'.scroll-scene *{animation:none!important}'}</style>
      </noscript>
    </div>
  );
}
