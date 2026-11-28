import * as React from "react";
const Moon = ({ dot = 6.25, ...props }: React.SVGProps<SVGSVGElement> & { dot?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 154 154" aria-hidden="true" {...props}>
    <circle cx={49} cy={7} r={dot} fill="currentColor" />
    <circle cx={63} cy={7} r={dot} fill="currentColor" />
    <circle cx={35} cy={21} r={dot} fill="currentColor" />
    <circle cx={49} cy={21} r={dot} fill="currentColor" />
    <circle cx={35} cy={35} r={dot} fill="currentColor" />
    <circle cx={49} cy={35} r={dot} fill="currentColor" />
    <circle cx={21} cy={49} r={dot} fill="currentColor" />
    <circle cx={35} cy={49} r={dot} fill="currentColor" />
    <circle cx={49} cy={49} r={dot} fill="currentColor" />
    <circle cx={21} cy={63} r={dot} fill="currentColor" />
    <circle cx={35} cy={63} r={dot} fill="currentColor" />
    <circle cx={49} cy={63} r={dot} fill="currentColor" />
    <circle cx={21} cy={77} r={dot} fill="currentColor" />
    <circle cx={35} cy={77} r={dot} fill="currentColor" />
    <circle cx={49} cy={77} r={dot} fill="currentColor" />
    <circle cx={63} cy={77} r={dot} fill="currentColor" />
    <circle cx={35} cy={91} r={dot} fill="currentColor" />
    <circle cx={49} cy={91} r={dot} fill="currentColor" />
    <circle cx={63} cy={91} r={dot} fill="currentColor" />
    <circle cx={77} cy={91} r={dot} fill="currentColor" />
    <circle cx={147} cy={91} r={dot} fill="currentColor" />
    <circle cx={35} cy={105} r={dot} fill="currentColor" />
    <circle cx={49} cy={105} r={dot} fill="currentColor" />
    <circle cx={63} cy={105} r={dot} fill="currentColor" />
    <circle cx={77} cy={105} r={dot} fill="currentColor" />
    <circle cx={91} cy={105} r={dot} fill="currentColor" />
    <circle cx={105} cy={105} r={dot} fill="currentColor" />
    <circle cx={119} cy={105} r={dot} fill="currentColor" />
    <circle cx={133} cy={105} r={dot} fill="currentColor" />
    <circle cx={147} cy={105} r={dot} fill="currentColor" />
    <circle cx={49} cy={119} r={dot} fill="currentColor" />
    <circle cx={63} cy={119} r={dot} fill="currentColor" />
    <circle cx={77} cy={119} r={dot} fill="currentColor" />
    <circle cx={91} cy={119} r={dot} fill="currentColor" />
    <circle cx={105} cy={119} r={dot} fill="currentColor" />
    <circle cx={119} cy={119} r={dot} fill="currentColor" />
    <circle cx={133} cy={119} r={dot} fill="currentColor" />
    <circle cx={77} cy={133} r={dot} fill="currentColor" />
    <circle cx={91} cy={133} r={dot} fill="currentColor" />
    <circle cx={105} cy={133} r={dot} fill="currentColor" />
  </svg>
);
export default Moon;
