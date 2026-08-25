import Link from "next/link";
import Image from "next/image";
import { Globe, Mail, MapPin, Share2, Users } from "lucide-react";
import { company } from "@/data/company";
import { footerLinks, paymentMethods } from "@/data/navigation";
import { Container } from "@/components/ui/container";

const columns = [
  { heading: "Shop", links: footerLinks.shop },
  { heading: "Categories", links: footerLinks.categories },
  { heading: "Customer Care", links: footerLinks.customerCare },
  { heading: "Company", links: footerLinks.company },
  { heading: "Policies", links: footerLinks.legal },
];

const socials = [
  { label: "Instagram", href: company.social.instagram, Icon: Share2 },
  { label: "Facebook", href: company.social.facebook, Icon: Users },
  { label: "Twitter", href: company.social.twitter, Icon: Globe },
];

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <Container className="py-14 md:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <Link href="/" aria-label={company.name}>
              <Image
                src="/logo/logo-light.svg"
                alt={company.name}
                width={240}
                height={44}
                className="h-11 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
              {company.description}
            </p>

            <div className="mt-7 space-y-3 text-sm text-primary-foreground/70">
              <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.22em] text-highlight">
                {company.name}
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-foreground/50" />
                <span>
                  {company.address.street}
                  <br />
                  {company.address.city}, {company.address.state} {company.address.zip}
                  <br />
                  {company.address.country}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-primary-foreground/50" />
                <a
                  href={`mailto:${company.email}`}
                  className="transition-colors hover:text-highlight"
                >
                  {company.email}
                </a>
              </p>
              <p className="text-xs text-primary-foreground/55">{company.hours}</p>
            </div>

            <div className="mt-7 flex items-center gap-2.5">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-primary-foreground/80 transition-colors hover:border-accent hover:bg-accent hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {columns.map((column) => (
              <div key={column.heading}>
                <h3 className="font-heading text-[11px] font-semibold uppercase tracking-[0.22em] text-highlight">
                  {column.heading}
                </h3>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={`${column.heading}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-5 py-6 sm:flex-row">
          <p className="text-xs text-primary-foreground/60">{company.copyright}</p>
          <div className="flex items-center gap-2">
            {paymentMethods.map((method) => (
              <Image
                key={method.name}
                src={method.icon}
                alt={method.name}
                width={40}
                height={27}
                className="h-7 w-auto rounded-[4px]"
              />
            ))}
          </div>
        </Container>
      </div>
    </footer>
  );
}
