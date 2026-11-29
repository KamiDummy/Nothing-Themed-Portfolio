import * as React from "react";
const Sun = ({ dot = 6.25, ...props }: React.SVGProps<SVGSVGElement> & { dot?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 154 154" aria-hidden="true" {...props}>
    <circle cx={77} cy={7} r={dot} fill="currentColor" />
    <circle cx={21} cy={21} r={dot} fill="currentColor" />
    <circle cx={77} cy={21} r={dot} fill="currentColor" />
    <circle cx={133} cy={21} r={dot} fill="currentColor" />
    <circle cx={35} cy={35} r={dot} fill="currentColor" />
    <circle cx={119} cy={35} r={dot} fill="currentColor" />
    <circle cx={63} cy={49} r={dot} fill="currentColor" />
    <circle cx={77} cy={49} r={dot} fill="currentColor" />
    <circle cx={91} cy={49} r={dot} fill="currentColor" />
    <circle cx={49} cy={63} r={dot} fill="currentColor" />
    <circle cx={63} cy={63} r={dot} fill="currentColor" />
    <circle cx={77} cy={63} r={dot} fill="currentColor" />
    <circle cx={91} cy={63} r={dot} fill="currentColor" />
    <circle cx={105} cy={63} r={dot} fill="currentColor" />
    <circle cx={7} cy={77} r={dot} fill="currentColor" />
    <circle cx={21} cy={77} r={dot} fill="currentColor" />
    <circle cx={49} cy={77} r={dot} fill="currentColor" />
    <circle cx={63} cy={77} r={dot} fill="currentColor" />
    <circle cx={77} cy={77} r={dot} fill="currentColor" />
    <circle cx={91} cy={77} r={dot} fill="currentColor" />
    <circle cx={105} cy={77} r={dot} fill="currentColor" />
    <circle cx={133} cy={77} r={dot} fill="currentColor" />
    <circle cx={147} cy={77} r={dot} fill="currentColor" />
    <circle cx={49} cy={91} r={dot} fill="currentColor" />
    <circle cx={63} cy={91} r={dot} fill="currentColor" />
    <circle cx={77} cy={91} r={dot} fill="currentColor" />
    <circle cx={91} cy={91} r={dot} fill="currentColor" />
    <circle cx={105} cy={91} r={dot} fill="currentColor" />
    <circle cx={63} cy={105} r={dot} fill="currentColor" />
    <circle cx={77} cy={105} r={dot} fill="currentColor" />
    <circle cx={91} cy={105} r={dot} fill="currentColor" />
    <circle cx={35} cy={119} r={dot} fill="currentColor" />
    <circle cx={119} cy={119} r={dot} fill="currentColor" />
    <circle cx={21} cy={133} r={dot} fill="currentColor" />
    <circle cx={77} cy={133} r={dot} fill="currentColor" />
    <circle cx={133} cy={133} r={dot} fill="currentColor" />
    <circle cx={77} cy={147} r={dot} fill="currentColor" />
  </svg>
);
export default Sun;
