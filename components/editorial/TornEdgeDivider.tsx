"use client";

interface TornEdgeDividerProps {
  topColor: string;
  bottomColor: string;
  flip?: boolean;
}

/**
 * Organic jagged cloud/torn-paper transition matching the signature
 * edge silhouette between Cream, Royal Blue, and Crimson bands on daddyyankee.com.
 */
export function TornEdgeDivider({
  topColor,
  bottomColor,
  flip = false,
}: TornEdgeDividerProps) {
  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: topColor }}
      className="relative w-full overflow-hidden leading-none select-none -my-px"
    >
      <svg
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        className={`block w-full h-12 sm:h-16 md:h-24 ${flip ? "scale-x-[-1]" : ""}`}
      >
        <path
          fill={bottomColor}
          d="M0,62 L24,52 L54,59 L86,36 L118,41 L148,18 L184,26 L216,12 L256,28 L292,20 L330,38 L372,22 L408,42 L452,14 L496,31 L536,8 L576,27 L618,52 L658,41 L698,64 L742,35 L784,54 L828,28 L874,47 L916,32 L962,58 L1006,44 L1052,68 L1098,49 L1144,72 L1190,56 L1236,78 L1284,48 L1330,36 L1378,24 L1412,34 L1440,22 L1440,96 L0,96 Z"
        />
      </svg>
    </div>
  );
}
