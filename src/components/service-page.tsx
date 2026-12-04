'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { Item } from '@/app/data/azure';
import { prefix } from '@/prefix';
import Header from './header';
import { CategoryDot } from './category-selector';
import { ChatBox } from './chatbox';
import CodeSnippet from './code-snippet';
import { CopyBox } from './ui/copy-box';

function ReferenceLink({ href, children }: { href: string; children: string }) {
  return <a className="inline-flex items-center gap-1 text-sm font-medium underline decoration-border underline-offset-4 hover:decoration-current" href={href} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={14} /></a>;
}

const dnsFields = [
  ['subresourceNames', 'Subresources'],
  ['privateDnsZoneNames', 'Private DNS zones'],
  ['publicDnsForwarderNames', 'Public DNS forwarders'],
] as const;

export default function ServicePage({ activeElement: service }: { activeElement: Item }) {
  const resource = service.resource && service.entity && `${service.resource}/${service.entity}`;
  const templateDocs = resource && `https://learn.microsoft.com/en-us/azure/templates/${resource}`;
  const examples = [
    { name: 'Terraform', language: 'hcl', code: service.terraformCode, docs: service.terraformUrl },
    { name: 'Bicep', language: 'bicep', code: service.bicepCode, docs: templateDocs && templateDocs + '?pivots=deployment-language-bicep' },
    { name: 'ARM template', language: 'json', code: service.armCode, docs: templateDocs && templateDocs + '?pivots=deployment-language-arm-template' },
  ];
  const environments = Object.entries(service.dnsConfiguration ?? {}).filter(([, data]) =>
    dnsFields.some(([key]) => data[key]?.length));
  const sections = [
    ['naming', 'Naming rules'], ['examples', 'Code examples'],
    ...(environments.length ? [['endpoints', 'Private endpoints']] : []),
    ['tools', 'Deployment tools'], ['ask', 'Ask about this service'],
  ];

  return <>
    <Header />
    <main className="service-page mx-auto max-w-[1280px] px-4 pb-20 sm:px-8 lg:px-12">
      <Link href="/" className="my-4 inline-flex min-h-11 items-center gap-2 rounded-lg border px-3 text-sm font-medium hover:bg-muted"><ArrowLeft size={16} />Back to periodic table</Link>
      <header className="max-w-3xl space-y-3 pb-8">
        <p className="flex items-center gap-2 text-sm text-muted-foreground"><CategoryDot category={service.category} />{service.category}</p>
        <div className="flex items-center gap-3">
          <Image width={42} height={42} alt="" src={prefix + service.icon} />
          <h1 className="text-4xl font-semibold capitalize tracking-tight sm:text-5xl">{service.name}</h1>
        </div>
        <p className="leading-relaxed">{service.description}</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {service.learnUrl && <ReferenceLink href={service.learnUrl}>Microsoft Learn</ReferenceLink>}
          {service.pricingReferenceUrl && <ReferenceLink href={service.pricingReferenceUrl}>Pricing</ReferenceLink>}
          {resource && <CopyBox text={resource} />}
        </div>
      </header>
      <div className="grid items-start gap-8 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="On this page" className="lg:sticky lg:top-24">
          <h2 className="mb-2 text-sm font-semibold">On this page</h2>
          <div className="flex flex-wrap gap-x-5 lg:flex-col lg:items-start">
            {sections.map(([id, label]) => <a key={id} href={'#' + id} className="py-2 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">{label}</a>)}
          </div>
        </nav>
        <div className="min-w-0 space-y-12">
          <section id="naming">
            <h2>Naming rules</h2>
            <dl className="grid grid-cols-2 gap-5 sm:grid-cols-4">
              <div><dt>Abbreviation</dt><dd><CopyBox text={service.slug} /></dd></div>
              <div><dt>Length</dt><dd className="font-mono text-sm">{service.length}</dd></div>
              <div><dt>Allowed characters</dt><dd>{service.restrictions}</dd></div>
              <div><dt>Uniqueness scope</dt><dd>{service.scope || 'See service documentation'}</dd></div>
            </dl>
          </section>
          <section id="examples">
            <h2>Code examples</h2>
            <p className="mb-5 text-sm text-muted-foreground">Replace placeholders before deployment.</p>
            <div className="space-y-7">{examples.map(example => <div key={example.name}>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2"><h3>{example.name}</h3>
                {example.docs && <ReferenceLink href={example.docs}>{example.name + ' documentation'}</ReferenceLink>}
              </div>
              <CodeSnippet codeString={example.code} language={example.language} />
            </div>)}</div>
          </section>
          {environments.length > 0 && <section id="endpoints"><h2>Private endpoints</h2>
            {environments.map(([environment, data]) => <div key={environment} className="mb-6">
              <h3 className="mb-3 capitalize">{environment}</h3>
              <dl className="space-y-3">{dnsFields.map(([key, label]) => data[key]?.length > 0 && <div key={key}>
                <dt>{label}</dt><dd className="flex flex-wrap gap-1">{data[key].map(value => <CopyBox key={value} text={value} />)}</dd>
              </div>)}</dl>
            </div>)}
          </section>}
          <section id="tools"><h2>Deployment tools</h2><div className="flex flex-wrap gap-5">
            {service.portalUrl && <ReferenceLink href={service.portalUrl}>Azure Portal</ReferenceLink>}
            <ReferenceLink href="https://shell.azure.com">Cloud Shell</ReferenceLink>
            <ReferenceLink href="https://azure.microsoft.com/en-us/pricing/calculator/">Pricing calculator</ReferenceLink>
          </div></section>
          <section id="ask"><h2>Ask about this service</h2><p className="text-sm text-muted-foreground">Get an AI-generated answer about {service.name}.</p><ChatBox key={service.id} serviceId={service.id} /></section>
        </div>
      </div>
    </main>
  </>;
}
