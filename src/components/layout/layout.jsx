import { Reveal } from "@/components/fx";

const Layout = ({ children, showHeader, label, title, accent, subtitle }) => (
  <div className="container my-6 md:my-16">
    {showHeader && (
      <header className="mb-10 border-b pb-8 md:mb-20 md:pb-10">
        {label && <p className="label mb-4 md:mb-6">{label}</p>}
        <Reveal
          lines={[
            <>
              {title} {accent && <span className="serif grad-text pr-[0.05em]">{accent}</span>}
            </>,
          ]}
          className="text-[clamp(2.75rem,11vw,9rem)] leading-[0.9] tracking-[-0.05em]"
        />
        {subtitle && <p className="mt-4 max-w-xl text-base text-muted-foreground md:mt-6 md:text-lg">{subtitle}</p>}
      </header>
    )}
    <div className="flex flex-col">{children}</div>
  </div>
);

export default Layout;
