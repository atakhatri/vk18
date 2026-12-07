import React from "react";

interface VkMonogramProps {
  className?: string;
}

/**
 * Angular, high-impact geometric VK18 architectural monogram echoing
 * Daddy Yankee's iconic slanted DY emblem.
 */
export function VkMonogram({ className = "w-10 h-10" }: VkMonogramProps) {
  return (
    <svg
      viewBox="0 0 220 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Slanted V */}
      <path
        d="M14 14H46L66 94L104 14H136L76 128H46L14 14Z"
        fill="currentColor"
      />
      {/* Interlocking Slanted K */}
      <path
        d="M126 14H156L134 62L186 14H214L154 68L192 128H159L129 77L116 128H88L126 14Z"
        fill="currentColor"
      />
      {/* Sharp architectural horizontal slash bar */}
      <path d="M18 110H208L202 120H12L18 110Z" fill="currentColor" opacity="0.92" />
    </svg>
  );
}
