// Thin adapter so the migrated components keep their original Link/NavLink API on TanStack Router.
import { Link as TLink, useLocation as useTLocation } from "@tanstack/react-router";
import type { ReactNode, MouseEventHandler } from "react";

type LinkProps = {
  to: string;
  className?: string;
  children?: ReactNode;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  "aria-label"?: string;
};

export function Link({ to, ...rest }: LinkProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return <TLink to={to as any} {...rest} />;
}

export function NavLink({
  to,
  className,
  children,
}: {
  to: string;
  className?: string | ((s: { isActive: boolean }) => string);
  children?: ReactNode;
}) {
  const { pathname } = useTLocation();
  const isActive = to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(to + "/");
  const cls = typeof className === "function" ? className({ isActive }) : className;
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <TLink to={to as any} className={cls} aria-current={isActive ? "page" : undefined}>
      {children}
    </TLink>
  );
}

export function useLocation() {
  return useTLocation();
}
