import * as React from "react";
const Mail = ({ dot = 6.25, ...props }: React.SVGProps<SVGSVGElement> & { dot?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 126 126" aria-hidden="true" {...props}>
    <circle cx={7} cy={21} r={dot} fill="currentColor" />
    <circle cx={21} cy={21} r={dot} fill="currentColor" />
    <circle cx={35} cy={21} r={dot} fill="currentColor" />
    <circle cx={49} cy={21} r={dot} fill="currentColor" />
    <circle cx={63} cy={21} r={dot} fill="currentColor" />
    <circle cx={77} cy={21} r={dot} fill="currentColor" />
    <circle cx={91} cy={21} r={dot} fill="currentColor" />
    <circle cx={105} cy={21} r={dot} fill="currentColor" />
    <circle cx={119} cy={21} r={dot} fill="currentColor" />
    <circle cx={7} cy={35} r={dot} fill="currentColor" />
    <circle cx={21} cy={35} r={dot} fill="currentColor" />
    <circle cx={105} cy={35} r={dot} fill="currentColor" />
    <circle cx={119} cy={35} r={dot} fill="currentColor" />
    <circle cx={7} cy={49} r={dot} fill="currentColor" />
    <circle cx={35} cy={49} r={dot} fill="currentColor" />
    <circle cx={91} cy={49} r={dot} fill="currentColor" />
    <circle cx={119} cy={49} r={dot} fill="currentColor" />
    <circle cx={7} cy={63} r={dot} fill="currentColor" />
    <circle cx={49} cy={63} r={dot} fill="currentColor" />
    <circle cx={77} cy={63} r={dot} fill="currentColor" />
    <circle cx={119} cy={63} r={dot} fill="currentColor" />
    <circle cx={7} cy={77} r={dot} fill="currentColor" />
    <circle cx={63} cy={77} r={dot} fill="currentColor" />
    <circle cx={119} cy={77} r={dot} fill="currentColor" />
    <circle cx={7} cy={91} r={dot} fill="currentColor" />
    <circle cx={119} cy={91} r={dot} fill="currentColor" />
    <circle cx={7} cy={105} r={dot} fill="currentColor" />
    <circle cx={21} cy={105} r={dot} fill="currentColor" />
    <circle cx={35} cy={105} r={dot} fill="currentColor" />
    <circle cx={49} cy={105} r={dot} fill="currentColor" />
    <circle cx={63} cy={105} r={dot} fill="currentColor" />
    <circle cx={77} cy={105} r={dot} fill="currentColor" />
    <circle cx={91} cy={105} r={dot} fill="currentColor" />
    <circle cx={105} cy={105} r={dot} fill="currentColor" />
    <circle cx={119} cy={105} r={dot} fill="currentColor" />
  </svg>
);
export default Mail;
