import "@/app/page-ground.css";

// The page background: the same grainy, slowly drifting colour field as the card covers, but
// quiet and warm, like crema. Fixed behind everything; the dot grid scrolls on top (body::after).
export function PageGround() {
  return (
    <div className="pg" aria-hidden="true">
      <div className="pg-blobs">
        <i className="b1" />
        <i className="b2" />
        <i className="b3" />
        <i className="b4" />
      </div>
      <svg className="pg-grain">
        <filter id="pg-grain">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 .25  0 0 0 0 .2  0 0 0 0 .15  0 0 0 .45 0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#pg-grain)" />
      </svg>
    </div>
  );
}
