import * as React from "react";
const Express = ({ dot = 6.5, ...props }: React.SVGProps<SVGSVGElement> & { dot?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 246 246" {...props}>
    <circle cx={53} cy={81} r={dot} fill="currentColor" />
    <circle cx={67} cy={81} r={dot} fill="currentColor" />
    <circle cx={81} cy={81} r={dot} fill="currentColor" />
    <circle cx={137} cy={81} r={dot} fill="currentColor" />
    <circle cx={221} cy={81} r={dot} fill="currentColor" />
    <circle cx={39} cy={95} r={dot} fill="currentColor" />
    <circle cx={95} cy={95} r={dot} fill="currentColor" />
    <circle cx={151} cy={95} r={dot} fill="currentColor" />
    <circle cx={207} cy={95} r={dot} fill="currentColor" />
    <circle cx={25} cy={109} r={dot} fill="currentColor" />
    <circle cx={109} cy={109} r={dot} fill="currentColor" />
    <circle cx={165} cy={109} r={dot} fill="currentColor" />
    <circle cx={193} cy={109} r={dot} fill="currentColor" />
    <circle cx={25} cy={123} r={dot} fill="currentColor" />
    <circle cx={39} cy={123} r={dot} fill="currentColor" />
    <circle cx={53} cy={123} r={dot} fill="currentColor" />
    <circle cx={67} cy={123} r={dot} fill="currentColor" />
    <circle cx={81} cy={123} r={dot} fill="currentColor" />
    <circle cx={95} cy={123} r={dot} fill="currentColor" />
    <circle cx={109} cy={123} r={dot} fill="currentColor" />
    <circle cx={179} cy={123} r={dot} fill="currentColor" />
    <circle cx={25} cy={137} r={dot} fill="currentColor" />
    <circle cx={165} cy={137} r={dot} fill="currentColor" />
    <circle cx={193} cy={137} r={dot} fill="currentColor" />
    <circle cx={39} cy={151} r={dot} fill="currentColor" />
    <circle cx={95} cy={151} r={dot} fill="currentColor" />
    <circle cx={151} cy={151} r={dot} fill="currentColor" />
    <circle cx={207} cy={151} r={dot} fill="currentColor" />
    <circle cx={53} cy={165} r={dot} fill="currentColor" />
    <circle cx={67} cy={165} r={dot} fill="currentColor" />
    <circle cx={81} cy={165} r={dot} fill="currentColor" />
    <circle cx={137} cy={165} r={dot} fill="currentColor" />
    <circle cx={221} cy={165} r={dot} fill="currentColor" />
  </svg>
);
export default Express;
