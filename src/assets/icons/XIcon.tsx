import type { SVG } from "@/types";

export default function XIcon(props: SVG) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M3 20.6777L20.6777 3.00005M3.53553 3L21.2132 20.6777"
        stroke="black"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
