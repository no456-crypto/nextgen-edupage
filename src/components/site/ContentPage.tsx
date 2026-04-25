import { PageHeader } from "./PageHeader";

interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: { label: string; to?: string }[];
  children: React.ReactNode;
}

export function ContentPage({ eyebrow, title, description, breadcrumbs, children }: Props) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} description={description} breadcrumbs={breadcrumbs} />
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">{children}</div>
      </section>
    </>
  );
}
