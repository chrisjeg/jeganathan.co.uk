import type { ReactNode } from "react";
import classNames from "classnames";
import "./Layout.scss";

interface FlexProps {
  children: ReactNode;
  center?: boolean;
  column?: boolean;
  className?: string;
  grow?: boolean;
  wrap?: boolean;
  spaceAround?: boolean;
}

export function Flex({ children, center, column, className, grow, wrap, spaceAround }: FlexProps) {
  return (
    <div
      className={classNames("flex", { center, column, grow, wrap, spaceAround }, className)}
    >
      {children}
    </div>
  );
}
