import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="foot col">
      <span>
        {site.name}, {new Date().getFullYear()}
      </span>
      <span>Designed and built in Sydney, on a lot of coffee</span>
    </footer>
  );
}
