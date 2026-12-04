'use client';

import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Calculator, CircleDollarSign, Terminal } from 'lucide-react';
import type { getPrivateEndpoints } from '@/app/data/private-endpoints';
import type { Item } from '@/app/data/azure';
import { prefix } from '@/prefix';
import Header from './header';
import { ConnectAgent } from './connect-agent';
import { ActionTooltip, TooltipProvider } from './ui/action-tooltip';
import { infracodebaseUrl } from '@/config';
import { CategoryDot } from './category-selector';
import ServiceAssistant from './service-assistant';
import ServiceOutline from './service-outline';
import { Icons } from './ui/icons';
import CodeSnippet from './code-snippet';
import { CopyBox } from './ui/copy-box';

function ReferenceLink({ href, children, icon }: { href: string; children: string; icon?: React.ReactNode }) {
  return <a className="inline-flex items-center gap-1 text-sm font-medium underline decoration-border underline-offset-4 hover:decoration-current" href={href} target="_blank" rel="noopener noreferrer">{icon}{children}<ArrowUpRight size={14} /></a>;
}

const cloudNames: Record<string, string> = { Commercial: 'Azure public cloud', Government: 'Azure Government', China: 'Azure operated by 21Vianet (China)' };

export default function ServicePage({ activeElement: service, endpoints }: { activeElement: Item; endpoints?: ReturnType<typeof getPrivateEndpoints> }) {
  const resource = service.resource && service.entity && `${service.resource}/${service.entity}`;
  const templateDocs = resource && `https://learn.microsoft.com/en-us/azure/templates/${resource.toLowerCase()}`;
  const retired = /^(Retired|Discontinued)/.test(service.lifecycle ?? '');
  const examples = retired ? [] : [
    { name: 'Terraform', language: 'hcl', code: service.terraformCode, docs: service.terraformUrl },
    { name: 'Bicep', language: 'bicep', code: service.bicepCode, docs: templateDocs && templateDocs + '?pivots=deployment-language-bicep' },
    { name: 'ARM template', language: 'json', code: service.armCode, docs: templateDocs && templateDocs + '?pivots=deployment-language-arm-template' },
  ].filter(example => example.code?.trim());
  const sections = [
    ['overview', 'Overview'], ['naming', 'Naming rules'], ...(examples.length ? [['examples', 'Code examples']] : []),
    ...examples.map(example => ['code-' + example.language, example.name]),
    ...(endpoints ? [['endpoints', 'Private endpoints']] : []),
    ['tools', 'Documentation and tools'],
  ];

  return <>
    <Header />
    <main className="service-page mx-auto max-w-[1160px] px-4 pb-24 sm:px-8 lg:px-12">
      <div className="my-4 flex flex-wrap items-center gap-1 min-[360px]:gap-2">
        <Button asChild variant="outline" className="h-11 gap-1 px-2 min-[360px]:gap-2 min-[360px]:px-3"><Link href="/"><ArrowLeft size={16} />Back to periodic table</Link></Button>
        <TooltipProvider delayDuration={250}>
          <ActionTooltip label="Start building with Infracodebase">
            <Button asChild variant="outline" className="h-11 w-11 p-0">
              <a href={infracodebaseUrl('service')} target="_blank" rel="noopener noreferrer" aria-label="Start building with Infracodebase (opens in a new tab)">
                <Image src="/infracodebase-light.svg" alt="" width={24} height={24} className="dark:hidden" />
                <Image src="/infracodebase-dark.png" alt="" width={24} height={24} className="hidden dark:block" />
              </a>
            </Button>
          </ActionTooltip>
          <ConnectAgent iconOnly />
        </TooltipProvider>
      </div>
      <div className="grid items-start gap-x-8 md:grid-cols-[minmax(0,1fr)_9rem] lg:gap-x-16 lg:grid-cols-[minmax(0,1fr)_12rem]">
        <ServiceOutline sections={sections} />
        <article className="min-w-0 space-y-10 md:col-start-1 md:row-start-1">
          <header id="overview" className="space-y-4">
            <p className="flex items-center gap-2 text-sm text-muted-foreground"><CategoryDot category={service.category} />{service.category}</p>
            <div className="flex items-center gap-3">
              <Image width={48} height={48} alt="" src={prefix + service.icon} />
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{service.name}</h1>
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
            <div className="mt-4"><ReferenceLink href="https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/resource-name-rules">Microsoft resource naming rules</ReferenceLink></div>
            {service.namingSource && <p className="mt-4 text-sm text-muted-foreground">{service.namingSource}{service.namingKey && <> · <a className="underline" href="https://registry.terraform.io/modules/Azure/avm-utl-naming/azure/0.3.0">AVM naming key</a> <code className="break-all">{service.namingKey}</code></>}</p>}
          </section>
          {examples.length > 0 && <section id="examples">
            <h2>Code examples</h2>
            <p className="mb-5 text-sm text-muted-foreground">{service.exampleNote || 'Adapt the examples to your environment and supply referenced resources and variables.'}</p>
            <div className="space-y-7">{examples.map(example => <div key={example.name} id={'code-' + example.language}>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2"><h3>{example.name}</h3>
                {example.docs && <ReferenceLink href={example.docs}>{example.name + ' documentation'}</ReferenceLink>}
              </div>
              {(example.code?.startsWith('resource symbolicname ') || (example.language === 'json' && /"name":\s*"string"/.test(example.code ?? '') && !(example.code ?? '').includes('"$schema"'))) &&
                <p className="mb-2 text-sm text-muted-foreground">Resource schema excerpt. Type placeholders show the shape of the resource. Use the linked reference for current API versions and deployment syntax.</p>}
              <CodeSnippet codeString={example.code} language={example.language} />
            </div>)}</div>
          </section>}
          {endpoints && <section id="endpoints"><h2>Private endpoints</h2>
            {endpoints.note && <div className="mb-4"><p className="mb-2">{endpoints.note.text}</p><ReferenceLink href={endpoints.note.url}>Service networking guidance</ReferenceLink></div>}
            {endpoints.target && <><p className="mb-2 text-sm">{endpoints.related ? 'Configure the private endpoint on the related resource' : 'Private endpoint target'} <code className="break-all">{endpoints.target}</code>.</p>
            <p className="mb-4 text-sm text-muted-foreground">Choose the group ID for the connection you need. Available groups and DNS records depend on the cloud, region, SKU, and enabled features.</p></>}
            {Object.entries(endpoints.clouds).map(([cloud, rows]) => <div key={cloud} className="mb-6">
              <h3>{cloudNames[cloud]}</h3>
              {rows.map(row => <dl key={row.groups.join(',')} className="space-y-2 border-b py-3">
                {([['Target subresources (group IDs)', row.groups], ['Private DNS zones', row.zones], ['Public DNS zones to forward', row.forwarders]] as const).filter(([, values]) => values.length > 0).map(([label, values]) => <div key={label}>
                  <dt>{label}</dt><dd className="flex flex-wrap gap-1">{values.map(value => <CopyBox key={value} text={value} />)}</dd>
                </div>)}
              </dl>)}
            </div>)}
            {endpoints.target && <ReferenceLink href="https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-dns">Microsoft private endpoint DNS reference and exceptions</ReferenceLink>}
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
