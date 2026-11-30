// Card art for each project: a grainy colour field with a real piece of the product on glass.
// Every fragment is cropped from real screens so it sits whole inside the card.

export type Frame = { src: string; w: number; h: number };

export type CardArt = {
  field: [base: string, a: string, b: string, c: string];
  label?: string; // shown above the screen, the product's own name
  frames?: Frame[]; // one frame, or two that alternate (a real state change)
  fan?: boolean; // show the frames side by side instead of alternating
  toast?: string; // a real confirmation from the product, slides in after
  press?: { right: string; bottom: string; width: string; height: string }; // tap on a real button
  dark?: boolean; // dark field: glass and label adjust
  plate: string; // deep colour for the case study's figure plates
  mascot?: { src: string; still: string }; // a character beside the screen; still is shown when motion is reduced
  bleed?: Frame; // a finished image that fills the whole card, cropped from the centre
};

const f = (src: string, w: number, h: number): Frame => ({ src: `/work/cards/${src}`, w, h });

export const cardArt: Record<string, CardArt> = {
  dibby: {
    plate: "#4B36C9",
    field: ["#E4E0F7", "#6B4EFF", "#C9F23F", "#3A2A9E"],
    // The image Dibby shows when a plan link is shared. Its words sit in the middle, so it crops well on a phone.
    bleed: f("dibby-share.webp", 1200, 630),
  },
  clarion: {
    plate: "#1E3AA8",
    field: ["#CFDDEB", "#3B7DD8", "#9CC8EE", "#1F3E7A"],
    label: "Clarion widget",
    frames: [f("clarion-a.webp", 445, 362), f("clarion-b.webp", 445, 362)],
  },
  picasso: {
    plate: "#3C2A7A",
    field: ["#DCD5EE", "#7B5BD6", "#C9B6F2", "#3C2A7A"],
    label: "Picasso",
    frames: [f("picasso.webp", 1200, 552)],
  },
  "provisioning-portal": {
    plate: "#1F4F3C",
    field: ["#D5E2D8", "#3E8E68", "#A9D3B5", "#1F4F3C"],
    label: "Provisioning portal",
    frames: [f("provisioning.webp", 890, 1040)],
    toast: "In sync",
  },
  iris: {
    plate: "#5A1F3C",
    field: ["#EBD8DE", "#C24A78", "#E9A9BF", "#5A1F3C"],
    label: "Iris",
    frames: [f("iris.webp", 378, 962)],
    toast: "From your Prognosis data",
  },
  "westpac-health-claiming": {
    plate: "#1F1C4F", // Westpac GEL Hero navy
    field: ["#E9D5CC", "#D9381E", "#E9A27A", "#7A2140"],
    label: "Claim Now",
    frames: [f("westpac.webp", 720, 926)],
    toast: "Sent to fund",
    press: { right: "4.4%", bottom: "3.4%", width: "44.6%", height: "11.6%" },
  },
  chameleon: {
    plate: "#1D2228",
    field: ["#EADBC9", "#D9381E", "#F2C230", "#3B6FD8"],
    fan: true,
    frames: [f("chameleon-cba.webp", 360, 608), f("chameleon-westpac.webp", 540, 912)],
  },
  "merchant-experience-app": {
    plate: "#8A3410",
    field: ["#F1DCC3", "#E8781E", "#F3B66B", "#9A3B12"],
    label: "Tipping",
    frames: [f("merchant.webp", 360, 560)],
  },
  xoda: {
    plate: "#1D2228",
    field: ["#2B2C30", "#4A4D55", "#7E828B", "#121316"],
    label: "XODA",
    frames: [f("xoda.webp", 850, 606)],
    dark: true,
  },
};
