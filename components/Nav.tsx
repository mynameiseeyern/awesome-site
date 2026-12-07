import { ThemeToggle } from "./ThemeToggle";
import { SoundToggle } from "./Sounds";
import { site } from "@/content/site";

export function Nav({ wide = false }: { wide?: boolean }) {
  return (
    <header className={`top col${wide ? " wide" : ""}`}>
      <a className="name" href="/#top">
        {site.name}
      </a>
      <nav aria-label="Primary">
        <ul>
          <li><a href="/#work">Work</a></li>
          <li><a href="/#how">How I work</a></li>
          <li><a href="/#experience">Experience</a></li>
          <li><a href="/#contact">Contact</a></li>
          <li><SoundToggle /></li>
          <li><ThemeToggle /></li>
        </ul>
      </nav>
    </header>
  );
}
