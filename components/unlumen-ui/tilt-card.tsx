"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ClippedCircle } from "@/components/unlumen-ui/clipped-circle";
import { Tilt, type TiltProps } from "@/components/unlumen-ui/tilt";

export interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  /** left half of the split badge pill; shown as a simple pill if `badgeLabel` is omitted */
  price?: string;
  /** right half of the split pill, coloured by `badgeVariant` */
  badgeLabel?: string;
  badgeVariant?: "success" | "warning";
  imageSrc?: string;
  imageAlt?: string;
  /** wraps the card in an anchor tag (or Next.js Link) */
  href?: string;
  children?: React.ReactNode;
  tiltProps?: Omit<TiltProps, "children" | "className">;
}

const BADGE_LABEL_CLASSES: Record<
  NonNullable<TiltCardProps["badgeVariant"]>,
  string
> = {
  success: "bg-[#10b981]/20 text-[#10b981] border-l border-[#2c3238]",
  warning: "bg-[#e05638]/20 text-[#e05638] border-l border-[#2c3238]",
};

export function TiltCard({
  title,
  description,
  price,
  badgeLabel,
  badgeVariant = "success",
  imageSrc,
  imageAlt = "",
  href,
  children,
  tiltProps,
  className,
  ...props
}: TiltCardProps) {
  const inner = (
    <Tilt
      rotationFactor={11}
      {...tiltProps}
      className={cn(
        "relative group overflow-hidden select-none",
        "bg-[#181c20] border border-[#2c3238] rounded-2xl",
        "flex flex-col justify-between",
        "min-h-[12rem] h-auto sm:h-52 md:h-56 w-full",
        "hover:border-[#3e454e] hover:shadow-[0_16px_36px_rgba(0,0,0,0.6)] transition-[border-color,box-shadow,background-color] duration-300 ease-out",
        className,
      )}
    >
      <div className="flex flex-row transition-colors duration-200 justify-between px-5 sm:px-6 py-4 sm:py-5 z-20">
        <div className="flex flex-col gap-1.5 flex-1 mr-3">
          <h2 className="text-lg sm:text-xl font-heading font-bold text-[#f0f2f5] tracking-tight leading-tight">
            {title}
          </h2>
          {description && (
            <p className="text-[#9ca3af] font-mono text-xs sm:text-[13px] leading-relaxed max-w-[280px] sm:max-w-xs">
              {description}
            </p>
          )}
          {children && <div className="mt-2 text-xs font-mono">{children}</div>}
        </div>

        {price && badgeLabel ? (
          <div className="inline-flex h-fit items-center text-xs font-mono whitespace-nowrap shrink-0 border border-[#2c3238] rounded-full overflow-hidden shadow-sm">
            <span className="bg-[#121518] text-[#f0f2f5] h-fit py-1 px-2.5 font-medium">
              {price}
            </span>
            <span
              className={cn(
                "text-xs h-fit py-1 px-2.5 font-bold tracking-wide uppercase",
                BADGE_LABEL_CLASSES[badgeVariant],
              )}
            >
              {badgeLabel}
            </span>
          </div>
        ) : price ? (
          <span className="h-fit rounded-full bg-[#121518] border border-[#2c3238] text-[#f0f2f5] px-3 py-1 text-xs font-mono font-medium whitespace-nowrap shrink-0">
            {price}
          </span>
        ) : null}
      </div>

      {imageSrc && (
        <img
          src={imageSrc}
          alt={imageAlt}
          width={288}
          height={224}
          loading="lazy"
          decoding="async"
          className={cn(
            "absolute z-10 top-20 sm:top-24 w-60 sm:w-72 -right-8 sm:-right-10",
            "rotate-[-5deg] border border-[#2c3238] rounded-xl shadow-2xl object-cover bg-[#121518]",
            "transition-transform duration-300 ease-out pointer-events-none",
            "group-hover:-rotate-3 group-hover:-translate-y-1.5 group-hover:-translate-x-1",
          )}
        />
      )}

      {/* Radial Shine on Hover via difference blend */}
      <ClippedCircle circleClassName="bg-white/15" circleSize={800} />
    </Tilt>
  );

  const focusClass =
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e05638] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0d0e] rounded-2xl";

  if (href) {
    const isInternal = href.startsWith("/");
    if (isInternal) {
      return (
        <Link
          href={href}
          className={cn("block cursor-pointer", focusClass)}
          {...(props as any)}
        >
          {inner}
        </Link>
      );
    }
    return (
      <a
        href={href}
        className={cn("block cursor-pointer", focusClass)}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {inner}
      </a>
    );
  }

  return (
    <div
      tabIndex={props.tabIndex ?? 0}
      className={cn("block", focusClass)}
      {...props}
    >
      {inner}
    </div>
  );
}
