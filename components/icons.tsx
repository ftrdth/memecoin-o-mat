import { cn } from "cn";
import type { ComponentProps } from "react";

type IconProps = ComponentProps<"svg">;

export function AxiomIcon({ className, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn("size-5 shrink-0", className)}
      fill="none"
      viewBox="0 0 36 36"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect fill="#14141A" height="36" rx="8" width="36" />
      <g clipPath="url(#axiom-mark-clip)">
        <path
          d="M24.1384 17.3876H11.8623L18.0001 7.00012L24.1384 17.3876Z"
          fill="#FCFCFC"
        />
        <path
          d="M31 29.0003L5 29.0003L9.96764 20.5933L26.0324 20.5933L31 29.0003Z"
          fill="#FCFCFC"
        />
      </g>
      <defs>
        <clipPath id="axiom-mark-clip">
          <rect
            fill="white"
            height="22"
            transform="translate(5 7)"
            width="26"
          />
        </clipPath>
      </defs>
    </svg>
  );
}

export function BasedBotIcon({ className, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn("size-5 shrink-0", className)}
      fill="none"
      viewBox="0 0 36 36"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M9.86 28.1c.42.1.82.26 1.18.5l3.01 1.96H9.22c-.83 0-1.24-.7-1.51-1.78l2.15-.68Zm13.1.19 2.72.8c-.27.94-.73 1.47-1.44 1.47h-4.83l3.55-2.27Z"
        fill="#fff"
      />
      <path
        d="m6.39 5.44 3.51 2.05c4.62-2.28 8.86-.35 12.05 3.93 1.22 1.64 1.73 3.62 2.07 5.61 2.34 2.22 4.65 3.35 7.26 3.73l3.6.47-7.66 3.9c.93 1.39 2.03 2.93 3.27 4.31-5.73.07-10.86-1.72-14.23-6.33-3.39 4.6-8.28 6.24-13.65 6.08l5.03-5.24c-3.17-.73-4.99-2.92-5.55-4.83l-.97-3.23c2.32 1.67 3.74 2.39 5.12 2.39 1.59 0 3.13-.68 4.54-1.8-.69-2.14-1.14-4.45-1.45-6.91l-3.32-.2a.25.25 0 0 1-.22-.19L5 5.95a.2.2 0 0 1 .15-.24l1.24-.27Z"
        fill="#1d1d1b"
      />
      <path
        d="m11.08 8.94.14 1.35c2.26 3.26 4.68 6.51 5.13 9.77 2.58 4.15 5.7 6.71 10.26 7.4-2.58-3.56-3.7-6.6-4.52-10.93-.29-1.53-.67-2.81-1.57-4.02-2.56-3.49-5.63-5.18-9.44-3.57Z"
        fill="#5b80bc"
      />
      <path
        d="M11.39 11.33c1.99 2.9 4.02 5.82 4.52 8.89-1.85 3.72-4.99 6.08-8.73 6.87 1.7-1.8 6.28-6.87 6.28-8.43a39.15 39.15 0 0 1-2.07-7.33Zm-.15 7.02c.18.26.14.71.02.95l-2.37 2.98c-1.71 0-3.37-1.17-4.37-2.46 2.48.65 4.72-.05 6.72-1.47Zm14.4 2.15a16.92 16.92 0 0 0 3.58 1.61l-2.61 1.31-.97-2.92Z"
        fill="#366fad"
      />
    </svg>
  );
}

export function FomoIcon({ className, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn("size-5 shrink-0", className)}
      fill="none"
      viewBox="0 0 180 180"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect fill="#0D0B1F" height="180" rx="30" width="180" />
      <path
        d="M28.5 69C39 55 53 46 67.5 46c12.5 0 22 5.7 27 15.8 9.8-9.7 21.3-15.8 33-15.8 18.7 0 32.5 14.7 32.5 35 0 26.4-22.9 53-48.6 53-12.5 0-22.4-6.1-27.4-16-9.8 10-21.7 16-33.8 16-14.4 0-25.3-8.3-29.8-23h30.9c.7 0 1.2-.4 1.4-1.1L63.6 70.7c.3-1-.2-1.7-1.2-1.7H28.5ZM89.5 69c-8.9 14.5-12 28.7-8.8 42h34c.8 0 1.2-.4 1.4-1.1l11.4-39.2c.3-1-.2-1.7-1.2-1.7H89.5Z"
        fill="#E8EBFC"
        fillRule="evenodd"
      />
    </svg>
  );
}

export function GmgnIcon({ className, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn("size-5 shrink-0", className)}
      fill="none"
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect fill="#A3E050" height="2" width="2" x="10" />
      <rect fill="#A3E050" height="2" width="2" x="12" />
      <rect fill="#457F2C" height="2" width="2" x="14" />
      <rect fill="#A3E050" height="2" width="2" x="22" />
      <rect fill="#A3E050" height="2" width="2" x="24" />
      <rect fill="#457F2C" height="2" width="2" x="26" />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 10 2)"
        width="2"
        x="10"
        y="2"
      />
      <rect fill="#D5F86B" height="2" width="2" x="10" y="2" />
      <rect fill="#D5F86B" height="2" width="2" x="12" y="2" />
      <rect fill="#A3E050" height="2" width="2" x="14" y="2" />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 18 2)"
        width="2"
        x="18"
        y="2"
      />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 22 2)"
        width="2"
        x="22"
        y="2"
      />
      <rect fill="#D5F86B" height="2" width="2" x="22" y="2" />
      <rect fill="#D5F86B" height="2" width="2" x="24" y="2" />
      <rect fill="#A3E050" height="2" width="2" x="26" y="2" />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 30 2)"
        width="2"
        x="30"
        y="2"
      />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 10 4)"
        width="2"
        x="10"
        y="4"
      />
      <rect fill="white" height="2" width="2" x="10" y="4" />
      <rect fill="white" height="2" width="2" x="12" y="4" />
      <rect fill="#A3E050" height="2" width="2" x="14" y="4" />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 18 4)"
        width="2"
        x="18"
        y="4"
      />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 22 4)"
        width="2"
        x="22"
        y="4"
      />
      <rect fill="white" height="2" width="2" x="22" y="4" />
      <rect fill="white" height="2" width="2" x="24" y="4" />
      <rect fill="#5DA040" height="2" width="2" x="26" y="4" />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 30 4)"
        width="2"
        x="30"
        y="4"
      />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 10 6)"
        width="2"
        x="10"
        y="6"
      />
      <rect fill="black" height="2" width="2" x="10" y="6" />
      <rect fill="white" height="2" width="2" x="12" y="6" />
      <rect fill="#A3E050" height="2" width="2" x="14" y="6" />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 18 6)"
        width="2"
        x="18"
        y="6"
      />
      <rect fill="#457F2C" height="2" width="2" x="18" y="6" />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 22 6)"
        width="2"
        x="22"
        y="6"
      />
      <rect fill="black" height="2" width="2" x="22" y="6" />
      <rect fill="white" height="2" width="2" x="24" y="6" />
      <rect fill="#5DA040" height="2" width="2" x="26" y="6" />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 30 6)"
        width="2"
        x="30"
        y="6"
      />
      <rect fill="#457F2C" height="2" width="2" x="2" y="8" />
      <rect fill="#457F2C" height="2" width="2" x="4" y="8" />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 10 8)"
        width="2"
        x="10"
        y="8"
      />
      <rect fill="black" height="2" width="2" x="10" y="8" />
      <rect fill="white" height="2" width="2" x="12" y="8" />
      <rect fill="#A3E050" height="2" width="2" x="14" y="8" />
      <rect fill="#A3E050" height="2" width="2" x="16" y="8" />
      <rect fill="#A3E050" height="2" width="2" x="18" y="8" />
      <rect fill="#5DA040" height="2" width="2" x="20" y="8" />
      <rect fill="black" height="2" width="2" x="22" y="8" />
      <rect fill="white" height="2" width="2" x="24" y="8" />
      <rect fill="#5DA040" height="2" width="2" x="26" y="8" />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 30 8)"
        width="2"
        x="30"
        y="8"
      />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 2 10)"
        width="2"
        x="2"
        y="10"
      />
      <rect fill="#D5F86B" height="2" width="2" x="2" y="10" />
      <rect fill="#D5F86B" height="2" width="2" x="4" y="10" />
      <rect fill="#457F2C" height="2" width="2" x="6" y="10" />
      <rect fill="#5DA040" height="2" width="2" x="8" y="10" />
      <rect fill="#A3E050" height="2" width="2" x="10" y="10" />
      <rect fill="#A3E050" height="2" width="2" x="12" y="10" />
      <rect fill="#A3E050" height="2" width="2" x="14" y="10" />
      <rect fill="#A3E050" height="2" width="2" x="16" y="10" />
      <rect fill="#A3E050" height="2" width="2" x="18" y="10" />
      <rect fill="#A3E050" height="2" width="2" x="20" y="10" />
      <rect fill="#A3E050" height="2" width="2" x="22" y="10" />
      <rect fill="#A3E050" height="2" width="2" x="24" y="10" />
      <rect fill="#A3E050" height="2" width="2" x="26" y="10" />
      <rect fill="#A3E050" height="2" width="2" x="28" y="10" />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 32 10)"
        width="2"
        x="32"
        y="10"
      />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 2 12)"
        width="2"
        x="2"
        y="12"
      />
      <rect fill="#A3E050" height="2" width="2" x="2" y="12" />
      <rect fill="#D5F86B" height="2" width="2" x="4" y="12" />
      <rect fill="#D5F86B" height="2" width="2" x="6" y="12" />
      <rect fill="#D5F86B" height="2" width="2" x="8" y="12" />
      <rect fill="#A3E050" height="2" width="2" x="10" y="12" />
      <rect fill="#A3E050" height="2" width="2" x="12" y="12" />
      <rect fill="#A3E050" height="2" width="2" x="14" y="12" />
      <rect fill="#A3E050" height="2" width="2" x="16" y="12" />
      <rect fill="#A3E050" height="2" width="2" x="18" y="12" />
      <rect fill="#A3E050" height="2" width="2" x="20" y="12" />
      <rect fill="#A3E050" height="2" width="2" x="22" y="12" />
      <rect fill="#A3E050" height="2" width="2" x="24" y="12" />
      <rect fill="#A3E050" height="2" width="2" x="26" y="12" />
      <rect fill="#5DA040" height="2" width="2" x="28" y="12" />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 32 12)"
        width="2"
        x="32"
        y="12"
      />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 2 14)"
        width="2"
        x="2"
        y="14"
      />
      <rect fill="#A3E050" height="2" width="2" x="2" y="14" />
      <rect fill="#A3E050" height="2" width="2" x="4" y="14" />
      <rect fill="#A3E050" height="2" width="2" x="6" y="14" />
      <rect fill="#A3E050" height="2" width="2" x="8" y="14" />
      <rect fill="#A3E050" height="2" width="2" x="10" y="14" />
      <rect fill="#A3E050" height="2" width="2" x="12" y="14" />
      <rect fill="#A3E050" height="2" width="2" x="14" y="14" />
      <rect fill="#A3E050" height="2" width="2" x="16" y="14" />
      <rect fill="#A3E050" height="2" width="2" x="18" y="14" />
      <rect fill="#A3E050" height="2" width="2" x="20" y="14" />
      <rect fill="#A3E050" height="2" width="2" x="22" y="14" />
      <rect fill="#A3E050" height="2" width="2" x="24" y="14" />
      <rect fill="#A3E050" height="2" width="2" x="26" y="14" />
      <rect fill="#5DA040" height="2" width="2" x="28" y="14" />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 32 14)"
        width="2"
        x="32"
        y="14"
      />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 2 16)"
        width="2"
        x="2"
        y="16"
      />
      <rect fill="#5DA040" height="2" width="2" x="2" y="16" />
      <rect fill="#5DA040" height="2" width="2" x="4" y="16" />
      <rect fill="black" height="2" width="2" x="6" y="16" />
      <rect fill="black" height="2" width="2" x="8" y="16" />
      <rect fill="black" height="2" width="2" x="10" y="16" />
      <rect fill="#A3E050" height="2" width="2" x="12" y="16" />
      <rect fill="#A3E050" height="2" width="2" x="14" y="16" />
      <rect fill="#A3E050" height="2" width="2" x="16" y="16" />
      <rect fill="#A3E050" height="2" width="2" x="18" y="16" />
      <rect fill="#A3E050" height="2" width="2" x="20" y="16" />
      <rect fill="#A3E050" height="2" width="2" x="22" y="16" />
      <rect fill="#A3E050" height="2" width="2" x="24" y="16" />
      <rect fill="#5DA040" height="2" width="2" x="26" y="16" />
      <rect fill="#5DA040" height="2" width="2" x="28" y="16" />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 32 16)"
        width="2"
        x="32"
        y="16"
      />
      <rect fill="#457F2C" height="2" width="2" x="2" y="18" />
      <rect fill="#457F2C" height="2" width="2" x="4" y="18" />
      <rect fill="#457F2C" height="2" width="2" x="6" y="18" />
      <rect fill="#5DA040" height="2" width="2" x="8" y="18" />
      <rect fill="#5DA040" height="2" width="2" x="10" y="18" />
      <rect fill="#5DA040" height="2" width="2" x="12" y="18" />
      <rect fill="#A3E050" height="2" width="2" x="14" y="18" />
      <rect fill="#A3E050" height="2" width="2" x="16" y="18" />
      <rect fill="#A3E050" height="2" width="2" x="18" y="18" />
      <rect fill="#A3E050" height="2" width="2" x="20" y="18" />
      <rect fill="#A3E050" height="2" width="2" x="22" y="18" />
      <rect fill="#5DA040" height="2" width="2" x="24" y="18" />
      <rect fill="#5DA040" height="2" width="2" x="26" y="18" />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 30 18)"
        width="2"
        x="30"
        y="18"
      />
      <rect fill="#457F2C" height="2" width="2" x="8" y="20" />
      <rect fill="#457F2C" height="2" width="2" x="10" y="20" />
      <rect fill="#5DA040" height="2" width="2" x="12" y="20" />
      <rect fill="#5DA040" height="2" width="2" x="14" y="20" />
      <rect fill="#A3E050" height="2" width="2" x="16" y="20" />
      <rect fill="#A3E050" height="2" width="2" x="18" y="20" />
      <rect fill="#5DA040" height="2" width="2" x="20" y="20" />
      <rect fill="#5DA040" height="2" width="2" x="22" y="20" />
      <rect
        fill="#5DA040"
        height="2"
        transform="rotate(90 26 20)"
        width="2"
        x="26"
        y="20"
      />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 28 20)"
        width="2"
        x="28"
        y="20"
      />
      <rect fill="#457F2C" height="2" width="2" x="12" y="22" />
      <rect fill="#5DA040" height="2" width="2" x="14" y="22" />
      <rect fill="#DFC855" height="2" width="2" x="16" y="22" />
      <rect fill="#DFC855" height="2" width="2" x="18" y="22" />
      <rect fill="#A3E050" height="2" width="2" x="20" y="22" />
      <rect fill="#5DA040" height="2" width="2" x="22" y="22" />
      <rect
        fill="#457F2C"
        height="2"
        transform="rotate(90 26 22)"
        width="2"
        x="26"
        y="22"
      />
      <rect fill="#457F2C" height="2" width="2" x="10" y="24" />
      <rect fill="#5DA040" height="2" width="2" x="12" y="24" />
      <rect fill="#DFC855" height="2" width="2" x="14" y="24" />
      <rect fill="#DFC855" height="2" width="2" x="16" y="24" />
      <rect fill="#DFC855" height="2" width="2" x="18" y="24" />
      <rect fill="#DFC855" height="2" width="2" x="20" y="24" />
      <rect fill="#A3E050" height="2" width="2" x="22" y="24" />
      <rect fill="#5DA040" height="2" width="2" x="24" y="24" />
      <rect fill="#457F2C" height="2" width="2" x="26" y="24" />
      <rect fill="#457F2C" height="2" width="2" x="10" y="26" />
      <rect fill="#5DA040" height="2" width="2" x="12" y="26" />
      <rect fill="#DFC855" height="2" width="2" x="14" y="26" />
      <rect fill="#DFC855" height="2" width="2" x="16" y="26" />
      <rect fill="#DFC855" height="2" width="2" x="18" y="26" />
      <rect fill="#DFC855" height="2" width="2" x="20" y="26" />
      <rect fill="#A3E050" height="2" width="2" x="22" y="26" />
      <rect fill="#5DA040" height="2" width="2" x="24" y="26" />
      <rect fill="#457F2C" height="2" width="2" x="26" y="26" />
      <rect fill="#457F2C" height="2" width="2" x="8" y="28" />
      <rect fill="#5DA040" height="2" width="2" x="10" y="28" />
      <rect fill="#A3E050" height="2" width="2" x="12" y="28" />
      <rect fill="#DFC855" height="2" width="2" x="14" y="28" />
      <rect fill="#DFC855" height="2" width="2" x="16" y="28" />
      <rect fill="#DFC855" height="2" width="2" x="18" y="28" />
      <rect fill="#DFC855" height="2" width="2" x="20" y="28" />
      <rect fill="#A3E050" height="2" width="2" x="22" y="28" />
      <rect fill="#A3E050" height="2" width="2" x="24" y="28" />
      <rect fill="#5DA040" height="2" width="2" x="26" y="28" />
      <rect fill="#457F2C" height="2" width="2" x="28" y="28" />
      <rect fill="#457F2C" height="2" width="2" x="8" y="30" />
      <rect fill="#5DA040" height="2" width="2" x="10" y="30" />
      <rect fill="#A3E050" height="2" width="2" x="12" y="30" />
      <rect fill="#DFC855" height="2" width="2" x="14" y="30" />
      <rect fill="#DFC855" height="2" width="2" x="16" y="30" />
      <rect fill="#DFC855" height="2" width="2" x="18" y="30" />
      <rect fill="#DFC855" height="2" width="2" x="20" y="30" />
      <rect fill="#A3E050" height="2" width="2" x="22" y="30" />
      <rect fill="#A3E050" height="2" width="2" x="24" y="30" />
      <rect fill="#5DA040" height="2" width="2" x="26" y="30" />
      <rect fill="#457F2C" height="2" width="2" x="28" y="30" />
    </svg>
  );
}

export function JupiterIcon({ className, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn("size-5 shrink-0", className)}
      fill="none"
      viewBox="0 0 256 256"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M26.1464 199.614C36.7084 214.305 50.2565 226.598 65.9023 235.686C81.5482 244.774 98.9383 250.452 116.932 252.348C107.675 238.417 94.218 225.6 77.4183 215.842C60.6186 206.084 42.8275 200.754 26.1464 199.614Z"
        fill="url(#jupiter-gradient)"
      />
      <path
        d="M99.9925 176.988C67.6261 158.185 32.5947 153.393 7.52861 161.858C9.94843 169.856 13.1398 177.599 17.0576 184.979C38.8358 184.475 62.6138 190.39 84.7394 203.241C106.865 216.092 123.787 233.828 134.143 253C142.499 252.743 150.811 251.679 158.963 249.822C153.896 223.858 132.35 195.796 99.9925 176.988Z"
        fill="url(#jupiter-gradient)"
      />
      <path
        d="M254.229 100.663C250.113 83.925 242.668 68.1877 232.336 54.3909C222.004 40.5942 208.997 29.0209 194.093 20.3621C179.189 11.7034 162.693 6.13675 145.59 3.99461C128.487 1.85247 111.128 3.17875 94.5489 7.89426C122.246 11.2839 152.99 21.6814 183.14 39.1972C213.291 56.7129 237.573 78.2665 254.229 100.663Z"
        fill="url(#jupiter-gradient)"
      />
      <path
        d="M213.93 162.049C199.753 138.505 175.467 115.959 145.55 98.5793C115.632 81.1992 84.0242 71.2719 56.5727 70.6152C32.4219 70.0432 14.296 77.0639 6.85584 89.8723C6.81347 89.9486 6.75415 90.0206 6.70754 90.0969C6.0381 92.4992 5.46187 94.9058 4.93648 97.3209C15.3256 93.2195 27.3629 90.9358 40.7476 90.6816C70.5124 90.1223 103.824 99.6428 134.563 117.502C165.302 135.361 190.093 159.592 204.346 185.717C210.736 197.488 214.723 209.076 216.303 220.147C218.142 218.503 219.947 216.804 221.697 215.037C221.743 214.957 221.773 214.872 221.82 214.787C229.26 201.966 226.383 182.747 213.93 162.049Z"
        fill="url(#jupiter-gradient)"
      />
      <path
        d="M122.788 137.754C76.9736 111.137 26.3458 106.968 2 125.543C2.04782 131.357 2.49231 137.161 3.3304 142.915C10.4921 140.744 17.8732 139.377 25.3373 138.839C52.5431 136.792 82.5368 144.372 109.755 160.193C136.974 176.014 158.43 198.326 170.132 222.956C173.367 229.703 175.834 236.792 177.488 244.09C182.902 241.967 188.167 239.48 193.245 236.646C197.321 206.292 168.616 164.375 122.788 137.754Z"
        fill="url(#jupiter-gradient)"
      />
      <path
        d="M237.496 122.641C223.158 99.1218 198.659 76.5132 168.53 59.0187C138.401 41.5241 106.67 31.4401 79.1295 30.6308C58.1352 30.0249 41.8736 35.1135 33.4419 44.7273C68.4522 38.7955 114.631 48.7651 159.391 74.7676C204.15 100.77 235.699 135.954 247.876 169.303C252.05 157.224 248.419 140.577 237.496 122.641Z"
        fill="url(#jupiter-gradient)"
      />
      <defs>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="jupiter-gradient"
          x1="169.969"
          x2="54.0834"
          y1="53.7813"
          y2="253"
        >
          <stop offset="0.0001" stopColor="#A4D756" />
          <stop offset="1" stopColor="#00B6E7" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function PumpFunIcon({ className, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn("size-5 shrink-0", className)}
      fill="none"
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M21.8855 184.247C-2.01603 162.076 -3.41853 124.726 18.753 100.824L94.7609 18.8855C116.932 -5.01605 154.282 -6.41855 178.184 15.7529C202.085 37.9244 203.488 75.274 181.316 99.1756L105.308 181.115C83.1367 205.016 45.7871 206.419 21.8855 184.247Z"
        fill="white"
      />
      <path
        clipRule="evenodd"
        d="M18.753 100.824C-3.41853 124.726 -2.01603 162.076 21.8855 184.247C45.7871 206.419 83.1367 205.016 105.308 181.115L145.81 137.452L59.2549 57.1621L18.753 100.824ZM40.6908 123.847C41.4209 122.946 41.2828 121.625 40.3824 120.895C39.482 120.165 38.1603 120.303 37.4302 121.203L34.9463 124.267C34.2162 125.167 34.3543 126.489 35.2547 127.219C36.1551 127.949 37.4768 127.811 38.2068 126.91L40.6908 123.847ZM34.5525 135.781C34.7653 134.641 34.014 133.545 32.8745 133.332C31.735 133.12 30.6388 133.871 30.4261 135.01C29.2814 141.142 29.7013 147.239 31.4916 152.718C31.8516 153.82 33.0367 154.421 34.1385 154.061C35.2404 153.701 35.8417 152.516 35.4816 151.414C33.9159 146.623 33.5335 141.24 34.5525 135.781ZM39.6257 160.27C38.8184 159.438 37.4897 159.418 36.6578 160.225C35.8259 161.032 35.8059 162.361 36.6131 163.193L40.0892 166.775C40.8964 167.607 42.2252 167.627 43.0571 166.82C43.889 166.013 43.909 164.684 43.1018 163.852L39.6257 160.27Z"
        fill="#5FCB88"
        fillRule="evenodd"
      />
      <path
        clipRule="evenodd"
        d="M3.06623 138.152C5.76813 147.035 10.7861 155.343 18.084 162.112C40.0735 182.51 74.4351 181.22 94.8329 159.23L161.563 87.2934C181.961 65.304 180.67 30.9424 158.681 10.5446C153.808 6.02469 148.328 2.56968 142.527 0.168847C155.378 1.14043 168.001 6.30744 178.184 15.7529C202.085 37.9244 203.488 75.274 181.316 99.1756L105.308 181.115C83.1367 205.016 45.7871 206.419 21.8855 184.247C8.6076 171.93 2.27306 154.929 3.06623 138.152Z"
        fill="#629393"
        fillOpacity="0.4"
        fillRule="evenodd"
      />
      <path
        clipRule="evenodd"
        d="M140.341 130.232L174.776 93.1092C193.598 72.8194 192.407 41.1138 172.117 22.2927C151.827 3.47151 120.122 4.66206 101.301 24.9518L66.8651 62.0744L140.341 130.232ZM181.316 99.1756C203.488 75.274 202.085 37.9244 178.184 15.7529C154.282 -6.41855 116.932 -5.01605 94.7609 18.8855L54.259 62.5478L140.814 142.838L181.316 99.1756Z"
        fill="#1D3934"
        fillRule="evenodd"
      />
      <path
        clipRule="evenodd"
        d="M25.2927 106.891L60.7988 68.6141L54.259 62.5478L18.753 100.824C-3.41853 124.726 -2.01603 162.076 21.8855 184.247C45.7871 206.419 83.1367 205.016 105.308 181.115L140.814 142.838L134.275 136.771L98.7685 175.048C79.9473 195.338 48.2417 196.528 27.9519 177.707C7.66214 158.886 6.47158 127.181 25.2927 106.891Z"
        fill="#1D3934"
        fillRule="evenodd"
      />
    </svg>
  );
}

export function TerminalIcon({ className, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn("size-5 shrink-0", className)}
      fill="none"
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect fill="#0F0F12" height="200" rx="25" width="200" x="0" y="0" />
      <g transform="translate(100 100) scale(1.05) translate(-100 -100)">
        <path
          d="M65.6522 67.9652L134.351 132.028L103.162 165.474C85.4722 184.444 55.7523 185.482 36.7817 167.791C17.8109 150.101 16.7731 120.381 34.4636 101.411L65.6522 67.9652Z"
          fill="#86EFAC"
          fillOpacity="0.4"
        />
        <path
          d="M48.1521 117.722C43.1454 124.601 36.8195 141.291 51.571 153.02"
          stroke="#86EFAC"
          strokeDasharray="7.42 14.83 24.72 14.83"
          strokeLinecap="round"
          strokeWidth="3.69"
        />
        <path
          d="M163.219 32.2039C182.19 49.8941 183.228 79.6143 165.539 98.5851L103.162 165.476L102.324 166.354C84.5454 184.476 55.4538 185.208 36.7796 167.795L35.9048 166.956C17.7825 149.178 17.0489 120.088 34.463 101.413L96.8402 34.5221C114.53 15.5529 144.25 14.5147 163.219 32.2039ZM68.8834 82.9977L43.6884 110.016C30.7493 123.892 31.5074 145.63 45.3823 158.569C59.2581 171.508 80.9975 170.749 93.9367 156.874L119.132 129.855L68.8834 82.9977ZM154.617 41.4294C140.742 28.4913 119.005 29.2507 106.066 43.1248L80.1046 70.9645L130.353 117.822L156.314 89.9822C169.252 76.1066 168.492 54.3683 154.617 41.4294Z"
          fill="#86EFAC"
        />
      </g>
    </svg>
  );
}

export function DexScreenerIcon({ className, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn("size-5 shrink-0", className)}
      fill="none"
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M0 0h64v64H0z" fill="#09090B" />
      <path
        d="M30.45 6.47c-1.2.1-2.67.44-3.9.89-1.76.63-3.88 1.86-5.39 3.12-1.26 1.05-2.67 2.58-3.57 3.87l-.38.54c-.04.05-1.23-.79-1.88-1.32-.37-.3-1.01-.88-1.43-1.27-.4-.4-.74-.7-.74-.69 0 .1.49 1.22.8 1.83.8 1.6 1.78 2.88 3.68 4.79 2.33 2.33 4.9 4.45 8.01 6.6 1.23.85 3.08 2.04 3.18 2.04q.07-.01.19-.13c.18-.2.8-.63 1.24-.84.54-.28 1.39-.46 1.93-.41q1.27.1 2.52 1.04c.24.18.45.34.47.34.04 0 2-1.25 2.72-1.73 4.73-3.2 8.87-6.89 10.88-9.7.8-1.12 1.48-2.37 1.85-3.4l.16-.46-.77.73q-1.5 1.4-2.64 2.18c-.33.22-.62.4-.64.4s-.19-.22-.38-.5c-.56-.8-1.28-1.67-2.04-2.45-3.86-4-8.79-5.94-13.87-5.47M15 19.2c-.63 1.66-.89 3.4-.99 6.48-.07 2.24-.17 3.59-.4 4.98-.48 3.08-1.15 5.25-2.6 8.33-.3.63-.53 1.16-.51 1.18.07.08 1.48-.86 2.35-1.57.32-.27.94-.82 1.38-1.24l.8-.76c.02.02-.34 1.81-.47 2.27a22 22 0 0 1-2.7 6.11c-.4.63-1.29 1.9-2 2.85-.17.24-.28.42-.26.42l.85-.4c2.22-1.1 4.1-2.53 5.9-4.48l.52-.56.17.72c.4 1.76 1.15 3.76 2.07 5.6.54 1.09 1.57 2.92 1.61 2.88l.27-.74c.3-.86.88-2.17 1.41-3.14.44-.8 1.22-2.07 1.27-2.08.02 0 .16.26.33.57 1.1 2.06 2.62 4.27 4.99 7.22.62.77 1.54 1.92 2.04 2.57l.93 1.19q.04.02.16-.15c.06-.1.78-1 1.6-2 3.4-4.25 4.74-6.13 6.18-8.75.27-.5.38-.64.43-.58.18.22.94 1.53 1.37 2.34.62 1.2 1.03 2.12 1.28 2.9.11.34.22.62.24.62.1 0 1.12-1.84 1.76-3.18.86-1.78 1.46-3.42 1.87-5.09l.23-.87c.02-.02.29.27.6.62 1.07 1.2 2.54 2.45 4.02 3.38.7.44 2.5 1.41 2.62 1.41.05 0-.28-.48-.72-1.06-1.31-1.77-2.1-3.05-2.84-4.59-.89-1.86-1.38-3.45-1.82-5.82-.04-.2.03-.14.86.65.97.92 1.71 1.55 2.42 2.01.5.34 1.18.75 1.25.75.02 0-.18-.46-.46-1.02q-2.31-4.68-2.85-9.66c-.05-.45-.12-1.52-.16-2.39-.18-4.32-.25-5.12-.59-6.44-.17-.67-.43-1.55-.52-1.71-.05-.1-.23.06-1.2 1.04-.63.64-1.38 1.38-1.68 1.64l-.53.48.09.3c.29.95.38 2.53.22 3.46-.48 2.66-2.5 4.65-5.24 5.17-.6.1-1.91.13-2.46.03l-.32-.05.03.19c.02.1.1.48.2.83.07.35.16.82.18 1.05l.05.42 1.38.87c2.26 1.43 2.99 1.9 2.99 1.94 0 .01-.2.15-.47.3-1.27.72-2.73 1.75-3.49 2.48-1.72 1.63-3.21 4.44-5.2 9.77-.44 1.21-1.32 3.7-1.37 3.9q-.04.16-.09.16c-.02 0-.13-.28-.24-.63-.35-1.07-1.47-4.11-1.96-5.35-1.77-4.42-3.14-6.7-4.95-8.26-.63-.53-1.94-1.45-2.81-1.95l-.58-.34c-.1-.07 0-.14.97-.79l2.16-1.38 1.1-.7c.02-.01.07-.27.11-.57.08-.53.32-1.61.43-1.86q.07-.14-.11-.08c-.78.2-2.21.16-3.14-.07-1.73-.45-3.25-1.56-4.05-2.96-.88-1.54-1.07-3.53-.52-5.5l.1-.36-.88-.82c-.48-.46-1.24-1.2-1.68-1.66l-.8-.82zm5.47 4.75c-.16.6-.1 1.54.14 2.24.63 1.84 2.53 2.97 4.65 2.75.9-.09 1.86-.36 1.73-.48l-1.64-1.12a66 66 0 0 1-4.77-3.48q-.08-.05-.11.1m22.62.14c-1.15.94-2.81 2.14-4.75 3.42-1.68 1.12-1.6 1-.68 1.25.65.18 1.93.23 2.6.1a4.3 4.3 0 0 0 2.1-1.14c.4-.38.52-.56.75-1.04.16-.31.31-.73.36-.91.09-.37.1-1.52.01-1.79l-.05-.16zm-11.62 3.66c-1.25.44-2.52 2.18-3.15 4.3-.16.52-.35 1.56-.47 2.58l-.03.28-1.09.65-1.16.7q-.1.04.46.49c.73.58 1.91 1.82 2.4 2.5 1.06 1.5 2.13 3.56 3.12 6 .2.53.39.98.4 1 .03.03.22-.41.45-.98 1.2-2.96 2.32-5.04 3.53-6.55.5-.62 1.31-1.43 1.98-1.96l.55-.44-.2-.14-1.16-.7-.96-.56-.03-.25c-.33-2.56-.7-3.72-1.6-5.07-.97-1.47-2.14-2.18-3.04-1.85"
        fill="#fff"
        fillRule="evenodd"
      />
    </svg>
  );
}

export function DexToolsIcon({ className, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn("size-5 shrink-0", className)}
      fill="none"
      viewBox="0 0 300 300"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M280.284 107.508V64.7935L19 193.188V235.903L280.284 107.508Z"
        fill="url(#dextools-gradient-0)"
      />
      <path
        d="M280.359 64.2942L237.395 43.3118L193.431 64.7935L280.11 107.508L280.359 64.2942Z"
        fill="url(#dextools-gradient-1)"
      />
      <path
        d="M19.25 192.948V235.663L62.7142 257.145L106.178 235.663L19.25 192.948Z"
        fill="url(#dextools-gradient-2)"
      />
      <path
        d="M19.25 64.5536V164.472L62.7142 142.989V43.072L19.25 64.5536Z"
        fill="url(#dextools-gradient-3)"
      />
      <path
        d="M62.7142 43.072L19.25 64.5536L120.916 114.513L164.38 93.0307L62.7142 43.072Z"
        fill="url(#dextools-gradient-4)"
      />
      <path
        d="M135.269 50.208L149.757 42.9641L164.246 49.9587L207.959 28.4763L149.757 0L91.805 28.4763L135.269 50.208Z"
        fill="url(#dextools-gradient-5)"
      />
      <path
        d="M179.108 185.841L135.394 207.324L236.811 257.282L280.275 235.801L179.108 185.841Z"
        fill="url(#dextools-gradient-6)"
      />
      <path
        d="M280.275 135.883L236.811 157.365V257.282L280.275 235.801V135.883Z"
        fill="url(#dextools-gradient-7)"
      />
      <path
        d="M164.248 250.041L149.76 257.285L135.271 250.041L91.8079 271.524L149.76 300L207.712 271.524L164.248 250.041Z"
        fill="url(#dextools-gradient-8)"
      />
      <defs>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="dextools-gradient-0"
          x1="149.702"
          x2="149.702"
          y1="64.3386"
          y2="235.627"
        >
          <stop stopColor="#00A3BF" />
          <stop offset="0.5" stopColor="#00B8D8" />
          <stop offset="1" stopColor="#00A3BF" />
        </linearGradient>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="dextools-gradient-1"
          x1="236.905"
          x2="236.905"
          y1="43.1507"
          y2="107.393"
        >
          <stop stopColor="#00A3BF" />
          <stop offset="0.53" stopColor="#00B7D7" />
          <stop offset="1" stopColor="#00B8D8" />
        </linearGradient>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="dextools-gradient-2"
          x1="62.634"
          x2="62.634"
          y1="193.04"
          y2="257.274"
        >
          <stop stopColor="#00B8D8" />
          <stop offset="0.36" stopColor="#00B5D5" />
          <stop offset="1" stopColor="#00A3BF" />
        </linearGradient>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="dextools-gradient-3"
          x1="40.9074"
          x2="40.9074"
          y1="43.166"
          y2="164.524"
        >
          <stop stopColor="#00A3BF" />
          <stop offset="0.34" stopColor="#00A3BF" />
          <stop offset="0.76" stopColor="#00B8D8" />
          <stop offset="1" stopColor="#00B8D8" />
        </linearGradient>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="dextools-gradient-4"
          x1="91.6658"
          x2="91.6658"
          y1="43.1667"
          y2="114.583"
        >
          <stop stopColor="#00B8D8" />
          <stop offset="0.5" stopColor="#00B8D8" />
          <stop offset="1" stopColor="#00A3BF" />
        </linearGradient>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="dextools-gradient-5"
          x1="149.968"
          x2="149.968"
          y1="0.339998"
          y2="50.2988"
        >
          <stop stopColor="#00A3BF" />
          <stop offset="1" stopColor="#00B8D8" />
        </linearGradient>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="dextools-gradient-6"
          x1="207.74"
          x2="207.74"
          y1="185.757"
          y2="257.27"
        >
          <stop stopColor="#00B8D8" />
          <stop offset="0.31" stopColor="#00B8D8" />
          <stop offset="0.81" stopColor="#00A4C0" />
          <stop offset="1" stopColor="#00A3BF" />
        </linearGradient>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="dextools-gradient-7"
          x1="258.574"
          x2="258.574"
          y1="135.982"
          y2="257.289"
        >
          <stop stopColor="#00A3BF" />
          <stop offset="1" stopColor="#00B8D8" />
        </linearGradient>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="dextools-gradient-8"
          x1="149.847"
          x2="149.847"
          y1="250.134"
          y2="300.093"
        >
          <stop stopColor="#00A3BF" />
          <stop offset="1" stopColor="#00B8D8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function GeckoTerminalIcon({ className, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn("size-5 shrink-0", className)}
      fill="none"
      viewBox="0 0 1000 1001"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M686.159 127.019C647.448 57.9457 574.55 14.6374 495.38 13.3023V13.3023C413.755 11.9257 337.513 55.3461 297.396 126.447L265.842 182.372C245.774 217.939 216.306 247.298 180.665 267.234L124.401 298.706C54.846 337.614 11.4067 410.746 10.5159 490.439L10.4303 498.097C9.52026 579.506 53.1373 654.913 124.158 694.716L178.015 724.9C213.776 744.941 243.306 774.471 263.347 810.232L293.531 864.089C333.334 935.11 408.741 978.727 490.15 977.817L498.62 977.722C577.878 976.836 650.682 933.861 689.755 864.898L724.423 803.709C744.557 768.173 774.082 738.864 809.765 718.991L860.72 690.612C932.422 650.678 976.322 574.517 974.938 492.456V492.456C973.603 413.293 930.305 340.801 861.238 302.093L803.721 269.859C767.96 249.817 738.43 220.287 718.389 184.526L686.159 127.019Z"
        fill="#7556F6"
      />
      <path
        d="M683.155 337.868C654.723 329.589 625.282 317.812 595.426 305.945C593.705 298.413 587.086 289.027 573.672 277.519C554.173 260.481 517.55 260.929 485.913 268.462C450.981 260.182 416.466 257.223 383.345 265.234C112.5 340.409 261.904 531.773 162.452 716.111C249.867 749.555 281.918 863.088 542.572 873.962C542.572 873.962 478.493 684.693 648.817 596.993C786.97 525.882 886.778 393.824 683.125 337.839L683.155 337.868Z"
        fill="#CBBDFF"
      />
      <path
        d="M777.954 491.567C716.609 535.118 646.776 568.148 547.799 568.148C501.471 568.148 492.063 518.559 461.435 542.86C445.617 555.414 389.881 583.482 345.63 581.36C300.994 579.207 229.736 553.083 209.704 458C210.833 553.716 207.925 636.616 162.373 716.2C243.507 755.403 276.839 850.258 315.297 896.45C371.868 964.396 446.532 993.519 545.133 972.252C528.721 856.784 637.753 638.81 694.202 580.941C715.57 559.031 756.526 523.252 777.954 491.567Z"
        fill="#CBBDFF"
      />
      <path
        d="M478.647 268.279C502.896 277.971 591.447 307.464 629.759 319.042C590.641 254.135 531.362 257.881 478.647 268.279Z"
        fill="#AC94FF"
      />
      <path
        d="M504.677 381.829C504.677 423.975 470.755 458.11 428.938 458.11C387.122 458.11 353.199 423.975 353.199 381.829C353.199 339.682 387.122 305.577 428.938 305.577C470.755 305.577 504.677 339.712 504.677 381.829Z"
        fill="white"
      />
      <ellipse
        cx="460.856"
        cy="381.284"
        fill="black"
        rx="44.4445"
        ry="62.2223"
      />
      <path
        d="M460.858 381.277L407.525 345.722V416.833L460.858 381.277Z"
        fill="white"
      />
    </svg>
  );
}

export function MatchaIcon({ className, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn("size-5 shrink-0", className)}
      fill="none"
      viewBox="0 0 25 24"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M18.6309 2.78483C18.5853 2.87583 18.4759 2.91469 18.3827 2.87299C16.9967 2.24455 15.3121 2.03223 14.2049 2.03223C10.2241 2.03223 6.24227 3.96682 6.24227 7.14692C6.24227 8.85213 7.52546 10.2948 9.40127 10.2948C11.474 10.2948 13.0207 8.78673 14.2706 7.40948C15.3892 6.16398 16.7057 4.78673 18.5805 4.78673C20.6209 4.78673 22.101 6.29479 22.101 8.32796C22.101 11.5412 18.2181 15.1479 12.8551 15.1479C7.49217 15.1479 3.61025 12.2948 3.61025 8.32796C3.61025 4.62275 8.01915 1.27867 12.8561 1.27867C15.3245 1.27867 17.1832 1.79431 18.551 2.53365C18.6414 2.58294 18.6766 2.69384 18.6309 2.78578V2.78483ZM12.8561 0C6.24227 0 0.846008 5.37725 0.846008 11.9678C0.846008 18.5583 6.24227 24.0009 12.8561 24.0009C19.4699 24.0009 24.9318 18.6237 24.9318 11.9678C24.9318 5.31185 19.5346 0 12.8561 0Z"
        fill="#3CBD68"
      />
    </svg>
  );
}

export function SolscanIcon({ className, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn("size-5 shrink-0", className)}
      fill="none"
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M32.08 20.94a11.04 11.04 0 0 1-.31 22.09 11.04 11.04 0 1 1 .3-22.09"
        fill="#c74ae3"
      />
      <path
        d="M46.41 55.57c-9.63 7.75-26.83 4.98-35.75-5.46C.86 38.63 2 21.4 13.25 11.2a27.97 27.97 0 0 1 38.77 1.25c10.17 10.46 10.62 27.8 1.1 37.6l-6.78-7.1c3.61-5.05 4.73-10.82 2.57-17.02C45.7 16.7 35.5 11.8 26.18 14.96c-9.2 3.12-14.22 13.01-11.35 22.33 2.9 9.42 12.75 14.78 22.2 11.87 1.88-.58 2.92-.24 4.14 1.16 1.6 1.86 3.47 3.5 5.24 5.25"
        fill="#00e8b5"
      />
    </svg>
  );
}

export function UniswapIcon({ className, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn("size-5 shrink-0", className)}
      fill="none"
      viewBox="0 0 400 434"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M325.144 65.7698C325.727 55.5419 327.119 48.7957 329.918 42.6348C331.025 40.1962 332.063 38.2003 332.223 38.2003C332.383 38.2003 331.902 40.0003 331.153 42.1999C329.118 48.1791 328.784 56.3572 330.186 65.872C331.965 77.9447 332.976 79.6866 345.782 92.7278C351.788 98.8446 358.775 106.559 361.307 109.871L365.912 115.894L361.307 111.59C355.676 106.327 342.724 96.0618 339.863 94.5945C337.945 93.6104 337.66 93.6274 336.477 94.801C335.387 95.8823 335.157 97.5072 335.005 105.189C334.77 117.16 333.132 124.845 329.18 132.528C327.042 136.684 326.705 135.797 328.64 131.106C330.084 127.604 330.231 126.064 330.22 114.475C330.198 91.1888 327.424 85.5906 311.153 76.0005C307.032 73.5711 300.24 70.0674 296.062 68.2141C291.883 66.3608 288.564 64.7467 288.685 64.6261C289.146 64.1691 305.013 68.7839 311.399 71.2318C320.899 74.8731 322.467 75.3449 323.621 74.9057C324.394 74.6113 324.768 72.367 325.144 65.7698Z"
        fill="#F50DB4"
      />
      <path
        d="M124.431 31.8931C118.795 31.0236 118.557 30.9216 121.209 30.5162C126.292 29.7389 138.292 30.7983 146.562 32.754C165.867 37.3182 183.434 49.0103 202.186 69.7754L207.168 75.2919L214.295 74.1524C244.318 69.3537 274.861 73.1675 300.407 84.9049C307.435 88.134 318.516 94.5618 319.9 96.2136C320.341 96.7401 321.151 100.129 321.699 103.745C323.597 116.255 322.647 125.843 318.8 133.005C316.707 136.903 316.59 138.138 317.997 141.473C319.121 144.135 322.253 146.105 325.355 146.1C331.703 146.092 338.536 135.885 341.702 121.683L342.96 116.042L345.452 118.849C359.117 134.248 369.85 155.248 371.694 170.196L372.174 174.093L369.877 170.55C365.924 164.454 361.952 160.303 356.866 156.956C347.697 150.922 338.002 148.868 312.327 147.523C289.139 146.307 276.015 144.337 263.002 140.117C240.861 132.937 229.699 123.375 203.399 89.0559C191.717 73.8123 184.497 65.3784 177.314 58.5864C160.994 43.1536 144.958 35.0599 124.431 31.8931Z"
        fill="#F50DB4"
      />
      <path
        d="M135.377 105.713C123.937 90.0473 116.858 66.0289 118.391 48.0742L118.864 42.518L121.469 42.9906C126.359 43.8778 134.791 46.9992 138.739 49.3844C149.574 55.9291 154.265 64.5458 159.037 86.6722C160.435 93.1531 162.269 100.487 163.113 102.97C164.472 106.967 169.605 116.302 173.779 122.365C176.785 126.731 174.788 128.8 168.143 128.204C157.994 127.293 144.246 117.856 135.377 105.713Z"
        fill="#F50DB4"
      />
      <path
        d="M311.254 222.301C257.789 200.891 238.958 182.307 238.958 150.95C238.958 146.336 239.118 142.56 239.313 142.56C239.507 142.56 241.576 144.083 243.909 145.945C254.751 154.593 266.891 158.287 300.501 163.164C320.279 166.034 331.408 168.352 341.675 171.738C374.308 182.502 394.497 204.345 399.312 234.098C400.711 242.743 399.891 258.955 397.623 267.5C395.832 274.248 390.367 286.413 388.918 286.879C388.516 287.009 388.122 285.477 388.019 283.393C387.469 272.221 381.793 261.345 372.26 253.197C361.421 243.934 346.859 236.559 311.254 222.301Z"
        fill="#F50DB4"
      />
      <path
        d="M273.719 231.195C273.049 227.231 271.888 222.168 271.138 219.944L269.773 215.901L272.307 218.73C275.814 222.645 278.585 227.654 280.933 234.325C282.726 239.417 282.927 240.932 282.914 249.206C282.9 257.33 282.676 259.032 281.021 263.616C278.411 270.843 275.172 275.967 269.737 281.468C259.971 291.354 247.415 296.828 229.295 299.098C226.145 299.492 216.965 300.157 208.895 300.574C188.556 301.626 175.17 303.8 163.142 308C161.412 308.605 159.868 308.972 159.711 308.816C159.225 308.334 167.414 303.479 174.178 300.238C183.716 295.668 193.211 293.175 214.484 289.651C224.992 287.91 235.844 285.799 238.6 284.958C264.624 277.023 278.001 256.544 273.719 231.195Z"
        fill="#F50DB4"
      />
      <path
        d="M298.228 274.486C291.125 259.299 289.493 244.635 293.385 230.959C293.802 229.498 294.471 228.302 294.874 228.302C295.276 228.302 296.953 229.203 298.598 230.305C301.872 232.496 308.437 236.188 325.928 245.672C347.754 257.507 360.198 266.672 368.66 277.142C376.071 286.312 380.658 296.755 382.865 309.49C384.115 316.704 383.383 334.061 381.521 341.325C375.653 364.229 362.015 382.22 342.562 392.718C339.712 394.256 337.153 395.519 336.876 395.524C336.599 395.53 337.638 392.904 339.184 389.688C345.728 376.083 346.473 362.849 341.526 348.118C338.496 339.099 332.32 328.094 319.849 309.493C305.35 287.868 301.795 282.113 298.228 274.486Z"
        fill="#F50DB4"
      />
      <path
        d="M97.4084 356.432C117.249 339.771 141.935 327.934 164.422 324.301C174.113 322.735 190.257 323.357 199.231 325.641C213.616 329.302 226.484 337.503 233.176 347.273C239.716 356.823 242.522 365.144 245.443 383.659C246.596 390.962 247.849 398.296 248.228 399.957C250.422 409.552 254.691 417.222 259.982 421.074C268.385 427.191 282.854 427.571 297.087 422.049C299.503 421.111 301.6 420.464 301.748 420.61C302.264 421.12 295.097 425.892 290.04 428.404C283.237 431.784 277.827 433.09 270.638 433.09C257.602 433.09 246.779 426.495 237.748 413.046C235.971 410.399 231.976 402.471 228.871 395.429C219.336 373.799 214.628 367.21 203.556 359.998C193.922 353.723 181.496 352.599 172.148 357.158C159.87 363.146 156.444 378.752 165.238 388.642C168.733 392.573 175.251 395.964 180.581 396.623C190.552 397.856 199.121 390.312 199.121 380.299C199.121 373.798 196.609 370.088 190.284 367.249C181.646 363.372 172.36 367.904 172.405 375.975C172.424 379.417 173.931 381.578 177.4 383.139C179.625 384.14 179.677 384.22 177.862 383.845C169.936 382.21 168.079 372.707 174.452 366.398C182.103 358.824 197.924 362.166 203.357 372.504C205.64 376.847 205.905 385.495 203.915 390.717C199.461 402.405 186.475 408.552 173.302 405.207C164.333 402.93 160.681 400.464 149.867 389.386C131.077 370.135 123.782 366.405 96.6926 362.198L91.5016 361.393L97.4084 356.432Z"
        fill="#F50DB4"
      />
      <path
        clipRule="evenodd"
        d="M9.2415 11.8782C71.9927 87.6272 115.213 118.88 120.016 125.483C123.981 130.935 122.489 135.836 115.695 139.678C111.917 141.813 104.15 143.977 100.261 143.977C95.8623 143.977 94.3522 142.29 94.3522 142.29C91.8018 139.884 90.3654 140.305 77.2685 117.183C59.0858 89.1221 43.8693 65.8442 43.4542 65.4545C42.4943 64.5531 42.5108 64.5836 75.4146 123.138C80.7309 135.342 76.472 139.822 76.472 141.56C76.472 145.096 75.5021 146.955 71.1164 151.82C63.8053 159.933 60.537 169.047 58.1777 187.911C55.5328 209.058 48.0957 223.995 27.485 249.56C15.4202 264.526 13.446 267.269 10.4018 273.3C6.56722 280.896 5.51286 285.15 5.08553 294.742C4.63386 304.883 5.51354 311.434 8.62869 321.13C11.3559 329.619 14.2026 335.224 21.4801 346.435C27.7605 356.109 31.3768 363.299 31.3768 366.111C31.3768 368.349 31.8063 368.352 41.5383 366.166C64.8282 360.936 83.7395 351.736 94.3756 340.462C100.958 333.483 102.503 329.63 102.554 320.067C102.587 313.812 102.365 312.503 100.665 308.904C97.898 303.048 92.8603 298.178 81.7568 290.629C67.2082 280.737 60.9944 272.774 59.2779 261.822C57.8699 252.836 59.5033 246.496 67.5518 229.719C75.8822 212.353 77.9466 204.953 79.3431 187.449C80.245 176.141 81.4941 171.681 84.761 168.101C88.1682 164.368 91.2354 163.104 99.6675 161.958C113.414 160.09 122.168 156.552 129.363 149.958C135.605 144.238 138.217 138.725 138.618 130.427L138.922 124.138L135.434 120.093C122.802 105.445 0.782165 0.363281 0.00480791 0.363281C-0.161257 0.363281 3.99542 5.54535 9.2415 11.8782ZM38.4675 306.217C41.3235 301.186 39.8061 294.719 35.0288 291.56C30.515 288.574 23.503 289.98 23.503 293.87C23.503 295.057 24.163 295.921 25.6504 296.683C28.155 297.965 28.3368 299.406 26.3662 302.352C24.3705 305.335 24.5316 307.958 26.8207 309.741C30.5099 312.614 35.7324 311.034 38.4675 306.217Z"
        fill="#F50DB4"
        fillRule="evenodd"
      />
      <path
        clipRule="evenodd"
        d="M147.597 165.257C141.144 167.228 134.87 174.031 132.928 181.164C131.744 185.515 132.416 193.149 134.19 195.506C137.057 199.314 139.829 200.317 147.336 200.264C162.033 200.162 174.809 193.893 176.294 186.056C177.512 179.632 171.901 170.729 164.172 166.82C160.183 164.804 151.701 164.004 147.597 165.257ZM164.778 178.619C167.044 175.416 166.053 171.954 162.198 169.613C154.858 165.155 143.757 168.844 143.757 175.741C143.757 179.174 149.546 182.92 154.852 182.92C158.384 182.92 163.217 180.825 164.778 178.619Z"
        fill="#F50DB4"
        fillRule="evenodd"
      />
    </svg>
  );
}
