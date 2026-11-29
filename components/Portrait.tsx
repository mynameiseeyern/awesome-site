import Image from "next/image";

// Ee's profile photo: black and white portrait on a terracotta gradient.
export function Portrait() {
  return (
    <div className="portrait ld" style={{ transitionDelay: ".3s" }}>
      <Image className="photo" src="/work/ee-dp.webp" alt="Ee Yern Ng" width={800} height={800} priority />
    </div>
  );
}
