'use client';

import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Calculator, CircleDollarSign, Terminal } from 'lucide-react';
import type { Item } from '@/app/data/azure';
import { prefix } from '@/prefix';
import Header from './header';
import { CategoryDot } from './category-selector';
import ServiceAssistant from './service-assistant';
import ServiceOutline from './service-outline';
import { Icons } from './ui/icons';
import CodeSnippet from './code-snippet';
import { CopyBox } from './ui/copy-box';

function ReferenceLink({ href, children, icon }: { href: string; children: string; icon?: React.ReactNode }) {
  return <a className="inline-flex items-center gap-1 text-sm font-medium underline decoration-border underline-offset-4 hover:decoration-current" href={href} target="_blank" rel="noopener noreferrer">{icon}{children}<ArrowUpRight size={14} /></a>;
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
    ['overview', 'Overview'], ['naming', 'Naming rules'], ['examples', 'Code examples'],
    ...examples.map(example => ['code-' + example.language, example.name]),
    ...(environments.length ? [['endpoints', 'Private endpoints']] : []),
    ['tools', 'Documentation and tools'],
  ];

  return <>
    <Header />
    <main className="service-page mx-auto max-w-[1160px] px-4 pb-24 sm:px-8 lg:px-12">
      <Button asChild variant="outline" className="my-4 h-11 gap-2"><Link href="/"><ArrowLeft size={16} />Back to periodic table</Link></Button>
      <div className="grid items-start gap-x-8 md:grid-cols-[minmax(0,1fr)_9rem] lg:gap-x-16 lg:grid-cols-[minmax(0,1fr)_12rem]">
        <ServiceOutline sections={sections} />
        <article className="min-w-0 space-y-10 md:col-start-1 md:row-start-1">
          <header id="overview" className="space-y-4">
            <p className="flex items-center gap-2 text-sm text-muted-foreground"><CategoryDot category={service.category} />{service.category}</p>
            <div className="flex items-center gap-3">
              <Image width={48} height={48} alt="" src={prefix + service.icon} />
              <h1 className="text-4xl font-semibold capitalize tracking-tight sm:text-5xl">{service.name}</h1>
            </div>
            <p className="max-w-[70ch] text-base leading-7 text-muted-foreground">{service.description}</p>
            {service.lifecycle && <p className="border-l-4 border-amber-500 pl-3 text-sm font-medium">{service.lifecycle}</p>}
            {resource && <CopyBox text={resource} />}
          </header>
          <section id="naming">
            <h2>Naming rules</h2>
            <dl className="grid grid-cols-2 gap-5 lg:grid-cols-[1fr_.7fr_2.1fr_1fr]">
              <div><dt>Abbreviation</dt><dd><CopyBox text={service.slug} /></dd></div>
              <div><dt>Length</dt><dd className="font-mono text-sm">{service.length}</dd></div>
              <div><dt>Allowed characters</dt><dd className="[overflow-wrap:anywhere]">{service.restrictions}</dd></div>
              <div><dt>Uniqueness scope</dt><dd>{service.scope || 'See service documentation'}</dd></div>
            </dl>
            {service.namingSource && <p className="mt-4 text-sm text-muted-foreground">{service.namingSource}{service.namingKey && <> · <a className="underline" href="https://registry.terraform.io/modules/Azure/avm-utl-naming/azure/0.3.0">AVM naming key</a> <code className="break-all">{service.namingKey}</code></>}</p>}
          </section>
          <section id="examples">
            <h2>Code examples</h2>
            <p className="mb-5 text-sm text-muted-foreground">{service.exampleNote || 'Replace placeholders before deployment.'}</p>
            <div className="space-y-7">{examples.map(example => <div key={example.name} id={'code-' + example.language}>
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
          <section id="tools">
            <h2>Documentation and tools</h2>
            <div className="reference-directory">
              {service.learnUrl && <ReferenceLink href={service.learnUrl} icon={<Icons.Microsoft width={24} height={24} />}>Microsoft Learn</ReferenceLink>}
              {service.pricingReferenceUrl && <ReferenceLink href={service.pricingReferenceUrl} icon={<CircleDollarSign size={19} />}>Service pricing</ReferenceLink>}
              {service.portalUrl && <ReferenceLink href={service.portalUrl} icon={<Icons.Azure width={20} height={20} />}>Azure Portal</ReferenceLink>}
              <ReferenceLink href="https://shell.azure.com" icon={<Terminal size={19} />}>Cloud Shell</ReferenceLink>
              <ReferenceLink href="https://azure.microsoft.com/en-us/pricing/calculator/" icon={<Calculator size={19} />}>Pricing calculator</ReferenceLink>
            </div>
          </section>
        </article>
      </div>
    </main>
    <ServiceAssistant key={service.id} service={service} />
  </>;
}
