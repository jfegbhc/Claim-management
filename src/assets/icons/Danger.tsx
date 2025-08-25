import type { SVG } from "@/types";

export default function Danger(props: SVG){
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 35 35" fill="none" {...props}>
      <path
        d="M16 5.00002C17.5286 4.67821 18.4714 4.67821 20 5.00002C27.2608 6.52861 20 24 20 24H16C16 24 8.73917 6.52861 16 5.00002Z"
        fill={props.color}
      />
      <path
        d="M21 28C21 29.6569 19.6569 31 18 31C16.3431 31 15 29.6569 15 28C15 26.3431 16.3431 25 18 25C19.6569 25 21 26.3431 21 28Z"
        fill={props.color}
      />
      <circle cx="17.5" cy="17.5" r="16.5" stroke={props.color} stroke-width="2" />
    </svg>
  );
};
