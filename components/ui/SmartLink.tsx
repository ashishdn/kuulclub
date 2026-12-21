import Link from "next/link";

type Props = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string };

export function SmartLink({ href, children, ...rest }: Props) {
  const external = /^(https?:|mailto:|tel:|#)/.test(href);
  if (external) {
    const newTab = href.startsWith("http") && !href.includes("kuulclub.com");
    return (
      <a href={href} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return <Link href={href} {...rest}>{children}</Link>;
}
