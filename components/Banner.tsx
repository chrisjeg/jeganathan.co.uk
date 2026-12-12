"use client";

import type { ReactNode } from "react";
import classNames from "classnames";
import { useOnVisible } from "@/lib/useOnVisible";
import "./Banner.scss";

interface BannerProps {
  children?: ReactNode;
  isToggledOnVisible?: boolean;
  color?: "red" | "yellow" | "green" | "blue" | "white";
  header?: string;
  className?: string;
  emoji?: string;
  description?: string;
  git?: string;
  href?: string;
  fullscreen?: boolean;
}

export default function Banner({
  children,
  isToggledOnVisible = true,
  color = "red",
  header,
  className,
  emoji,
  description = "",
  git,
  href,
  fullscreen,
}: BannerProps) {
  const [ref, isVisible] = useOnVisible<HTMLDivElement>();

  return (
    <div className={classNames("banner", color, className)}>
      <div
        ref={ref}
        className={classNames("banner-content", {
          "banner-visible": !isToggledOnVisible || isVisible,
          fullscreen,
        })}
      >
        {header && (
          <h2 className="slide-transition">
            {emoji && (
              <span role="img" aria-label="emoji">
                {emoji}
              </span>
            )}{" "}
            {header}
          </h2>
        )}
        {children}
        <div className="banner-info">
          <section>{" " + description}</section>
          {git && <a href={git}> Check it out on GitHub! </a>}
          {href && <a href={href}> Check it out! </a>}
        </div>
      </div>
    </div>
  );
}
