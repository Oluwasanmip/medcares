import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "t-button inline-flex items-center justify-center gap-2 rounded-full select-none no-underline transition-[background-color,color,transform,box-shadow] duration-200 motion-safe:active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none aria-disabled:opacity-60 aria-disabled:pointer-events-none";
const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent-hover shadow-soft",
  secondary: "border-2 border-line-strong text-fg hover:bg-accent-soft",
  ghost: "text-accent-text hover:bg-accent-soft",
};
const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 py-2.5",
  lg: "min-h-12 px-7 py-3.5",
};

type CommonProps = { variant?: Variant; size?: Size; children: ReactNode; className?: string };
type AnchorProps = CommonProps & { href: string } & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">;
type ButtonProps = CommonProps & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

/** One shared button. Renders an <a> when `href` is given, otherwise a <button>. 44px+ touch target. */
export function Button(props: AnchorProps | ButtonProps) {
  const { variant = "primary", size = "md", className = "", children } = props;
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  if (props.href !== undefined) {
    const { variant: _v, size: _s, className: _c, children: _ch, ...rest } = props;
    return <a className={cls} {...rest}>{children}</a>;
  }
  const { variant: _v, size: _s, className: _c, children: _ch, ...rest } = props as ButtonProps;
  return <button type="button" className={cls} {...rest}>{children}</button>;
}
