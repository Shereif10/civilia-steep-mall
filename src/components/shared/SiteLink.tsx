import NextLink from "next/link";
import { useLocale } from "next-intl";
import type { ComponentProps } from "react";
import { getPathname } from "@/i18n/navigation";

type Props = Omit<ComponentProps<typeof NextLink>, "href"> & { href: string };

/* A page of this site opens straight in the visitor's language, with no redirect on the way. Other links pass through as they are. */
export default function SiteLink({ href, ...props }: Props) {
  const locale = useLocale();
  const internal = href.startsWith("/");
  return (
    <NextLink
      href={internal ? getPathname({ locale, href: href as Parameters<typeof getPathname>[0]["href"] }) : href}
      {...props}
    />
  );
}
