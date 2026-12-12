import Mark from "./Mark";

/**
 * Homepage load intro: the logo mark builds on a white screen, then the screen opens like an automatic door.
 * The seam follows the chevron's inner edge, extended into a full-height arrow, so the left door carries the
 * left square away and the right door pushes the blue arrow forward. CSS only (.lt-door in globals.css).
 * Rendered by the root layout (outside the page wrapper, whose fade-in transform would trap a fixed element);
 * the inline script hides it with .lt-seen on <html> unless this is the first homepage load of the session.
 * Never blocks clicks; skipped for reduced motion.
 */
const SEEN = `try{var d=document.documentElement;if(location.pathname!=='/'||sessionStorage.getItem('lt-door'))d.classList.add('lt-seen');else sessionStorage.setItem('lt-door','1')}catch(e){}`;

export default function DoorReveal() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SEEN }} />
      <div aria-hidden className="lt-door">
        <div className="lt-door-panel lt-door-left">
          <Mark className="lt-door-mark" />
        </div>
        <div className="lt-door-panel lt-door-right">
          <Mark className="lt-door-mark" />
        </div>
      </div>
    </>
  );
}
