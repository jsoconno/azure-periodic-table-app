'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Header from './header';

import type { Item } from '@/app/data/azure';
import { CategoryDot } from './category-selector';
import { prefix } from '@/prefix';
import useMobile from '@/custom-hooks/use-mobile';
import CodeSnippet from './code-snippet';
import { CopyBox } from './ui/copy-box';
import { Icons } from './ui/icons';
import { ChatBox } from './chatbox';
import { URLBox } from './ui/url-box';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from './ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from './ui/tabs';
import { Label } from './ui/label';

export default function ServicePage({ activeElement }: { activeElement: Item }) {
  const isMobile = useMobile();

  function toProperCase(text: string): string {
    return text
      .toLowerCase()
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  const summary = activeElement.description.match(/^.*?[.!?](?=\s+[A-Z])/)?.[0] || activeElement.description;
  const remainingDescription = activeElement.description.slice(summary.length).trim();

  const hasPrivateEndpointData = (element: Item) => {
    const { dnsConfiguration } = element;
    if (!dnsConfiguration) return false;

    const { commercial, government, china } = dnsConfiguration;

    return (
      (commercial?.subresourceNames?.length ?? 0) > 0 ||
      (government?.subresourceNames?.length ?? 0) > 0 ||
      (china?.subresourceNames?.length ?? 0) > 0
    );
  };

  return (
    <main className="service-page mx-auto max-w-[1440px] px-4 pb-12 sm:px-8 lg:px-12">
      <div className="border-b py-3"><Header /></div>
      <Link href="/" className="my-3 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft size={16} />Azure Periodic Table</Link>
      <header className="space-y-3 pb-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground"><CategoryDot category={activeElement.category} />{activeElement.category}</div>
          <div className="flex items-center gap-3 pr-7">
            <Image width={34} height={34} alt="" src={`${prefix}${activeElement.icon}`} />
            <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">{toProperCase(activeElement.name)}</h1>
          </div>
          <p className="max-w-3xl pt-1 leading-relaxed">{summary}</p>
          {remainingDescription && <details className="max-w-3xl text-sm text-muted-foreground">
            <summary className="w-fit cursor-pointer underline underline-offset-2">More about this service</summary>
            <p className="mt-1 leading-relaxed">{remainingDescription}</p>
          </details>}
        <div className="flex flex-wrap items-center gap-2">
          {activeElement.learnUrl && <URLBox href={activeElement.learnUrl} text="Microsoft Learn" />}
          {activeElement.pricingReferenceUrl && <URLBox href={activeElement.pricingReferenceUrl} text="Pricing" />}
          {activeElement.resource && activeElement.entity && <CopyBox text={`${activeElement.resource}/${activeElement.entity}`} />}
        </div>
      </header>
      <div className="grid gap-6 border-t pt-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section aria-labelledby="naming-heading" className="min-w-0 self-start rounded-xl border bg-muted p-5 lg:col-start-2 lg:row-start-1">
          <h2 id="naming-heading" className="mb-3 text-sm font-semibold">Naming rules</h2>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            <div><dt>Abbreviation</dt><dd><CopyBox text={activeElement.slug} /></dd></div>
            <div><dt>Length</dt><dd className="font-mono">{activeElement.length}</dd></div>
            <div><dt>Allowed characters</dt><dd>{activeElement.restrictions}</dd></div>
            <div><dt>Uniqueness scope</dt><dd>{activeElement.scope || 'See service documentation'}</dd></div>
          </dl>
        </section>
        <Tabs defaultValue="code" className="min-w-0 lg:col-start-1 lg:row-start-1">
          <TabsList aria-label="Service details" className="service-sections">
            <TabsTrigger value="code">Code</TabsTrigger>
            <TabsTrigger value="chat">Ask</TabsTrigger>
            <TabsTrigger value="utilities">Utilities</TabsTrigger>
            {hasPrivateEndpointData(activeElement) && <TabsTrigger value="endpoints">Private endpoints</TabsTrigger>}
          </TabsList>
          <TabsContent value="chat" forceMount className="data-[state=inactive]:hidden">
        {/* Chat Card */}
        <div className="my-6">
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <CardTitle>Chat</CardTitle>
                <div className="flex items-center bg-gray-200 dark:bg-gray-700 text-xs px-2 py-1 rounded">
                  <Icons.Wand2 width={16} height={16} className="mr-1" />
                  <span>Powered by AI</span>
                </div>
              </div>
              <CardDescription>
                Talk to this service to learn more about it.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChatBox key={activeElement.id} serviceId={activeElement.id} />
            </CardContent>
          </Card>
        </div>

          </TabsContent>
          <TabsContent value="code">
        {/* Code Card */}
        <div className="my-6">
          <Card>
            <CardHeader>
              <CardTitle>Code</CardTitle>
              <CardDescription>
                Choose a language. Replace placeholders before deployment.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="terraform">
                <TabsList>
                  <TabsTrigger value="terraform">Terraform</TabsTrigger>
                  <TabsTrigger value="bicep">Bicep</TabsTrigger>
                  <TabsTrigger value="arm">ARM Template</TabsTrigger>
                </TabsList>
                <TabsContent value="terraform">
                  {activeElement?.terraformUrl && (
                    <URLBox
                      href={activeElement.terraformUrl}
                      text="Official Documentation"
                      className="mr-6 my-4"
                      icon={<Icons.Terraform width={20} height={20} />}
                      size="md"
                    />
                  )}
                  <CodeSnippet codeString={activeElement.terraformCode} language="hcl" />
                </TabsContent>
                <TabsContent value="bicep">
                  {activeElement?.resource && activeElement?.entity && (
                    <URLBox
                      href={`https://learn.microsoft.com/en-us/azure/templates/${activeElement?.resource}/${activeElement?.entity}?pivots=deployment-language-bicep`}
                      text="Official Documentation"
                      className="mr-6 my-4"
                      icon={<Icons.Microsoft width={20} height={20} />}
                      size="md"
                    />
                  )}
                  <CodeSnippet codeString={activeElement.bicepCode} language="bicep" />
                </TabsContent>
                <TabsContent value="arm">
                  {activeElement?.resource && activeElement?.entity && (
                    <URLBox
                      href={`https://learn.microsoft.com/en-us/azure/templates/${activeElement?.resource}/${activeElement?.entity}?pivots=deployment-language-arm-template`}
                      text="Official Documentation"
                      className="mr-6 my-4"
                      icon={<Icons.Microsoft width={20} height={20} />}
                      size="md"
                    />
                  )}
                  <CodeSnippet codeString={activeElement.armCode} language="json" />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

          </TabsContent>
          <TabsContent value="utilities">
        <div className="my-6">
          <Card>
            <CardHeader>
              <CardTitle>Utilities</CardTitle>
              <CardDescription>
                Utilities to support app deployment or configuration.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap">
                {activeElement?.portalUrl && (
                  <URLBox
                    href={activeElement.portalUrl}
                    text={isMobile ? 'Portal' : 'Azure Portal'}
                    size="md"
                    className="mr-4 mb-2"
                    icon={<Icons.Azure width={20} height={20} />}
                  />
                )}
                <URLBox
                  href="https://shell.azure.com"
                  text={isMobile ? 'Shell' : 'Cloud Shell'}
                  size="md"
                  className="mr-4 mb-2"
                  icon={<Icons.Azure width={20} height={20} />}
                />
                <URLBox
                  href="https://azure.microsoft.com/en-us/pricing/calculator/"
                  text={isMobile ? 'Pricing' : 'Pricing Calculator'}
                  size="md"
                  className="mr-4 mb-2"
                  icon={<Icons.Microsoft width={20} height={20} />}
                />
              </div>
            </CardContent>
          </Card>
        </div>

          </TabsContent>
          <TabsContent value="endpoints">
        {hasPrivateEndpointData(activeElement) && (
          <div className="my-6">
            <Card>
              <CardHeader>
                <CardTitle>Private Endpoints</CardTitle>
                <CardDescription>
                  Details to successfully deploy private endpoints on Azure.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="commercial">
                  <TabsList>
                    {(activeElement?.dnsConfiguration?.commercial?.subresourceNames?.length ?? 0) > 0 && (
                      <TabsTrigger value="commercial">Commercial</TabsTrigger>
                    )}
                    {(activeElement?.dnsConfiguration?.government?.subresourceNames?.length ?? 0) > 0 && (
                      <TabsTrigger value="government">Government</TabsTrigger>
                    )}
                    {(activeElement?.dnsConfiguration?.china?.subresourceNames?.length ?? 0) > 0 && (
                      <TabsTrigger value="china">China</TabsTrigger>
                    )}
                  </TabsList>

                  {(activeElement?.dnsConfiguration?.commercial?.subresourceNames?.length ?? 0) > 0 && (
                    <TabsContent value="commercial">
                      <div className="mt-6">
                        <Label>Sub-Resource Names</Label>
                        <div className="flex flex-wrap">
                          {activeElement?.dnsConfiguration?.commercial?.subresourceNames?.map(
                            (name, index) => (
                              <CopyBox key={index} text={name} />
                            )
                          )}
                        </div>
                      </div>
                      <div className="mt-6">
                        <Label>Private DNS Zone Names</Label>
                        <div className="flex flex-wrap">
                          {activeElement?.dnsConfiguration?.commercial?.privateDnsZoneNames?.map(
                            (name, index) => (
                              <CopyBox key={index} text={name} />
                            )
                          )}
                        </div>
                      </div>
                      <div className="mt-6">
                        <Label>Public DNS Zone Forwarders</Label>
                        <div className="flex flex-wrap">
                          {activeElement?.dnsConfiguration?.commercial?.publicDnsForwarderNames?.map(
                            (name, index) => (
                              <CopyBox key={index} text={name} />
                            )
                          )}
                        </div>
                      </div>
                    </TabsContent>
                  )}

                  {(activeElement?.dnsConfiguration?.government?.subresourceNames?.length ?? 0) > 0 && (
                    <TabsContent value="government">
                      <div className="mt-6">
                        <Label>Sub-Resource Names</Label>
                        <div className="flex flex-wrap">
                          {activeElement?.dnsConfiguration?.government?.subresourceNames?.map(
                            (name, index) => (
                              <CopyBox key={index} text={name} />
                            )
                          )}
                        </div>
                      </div>
                      <div className="mt-6">
                        <Label>Private DNS Zone Names</Label>
                        <div className="flex flex-wrap">
                          {activeElement?.dnsConfiguration?.government?.privateDnsZoneNames?.map(
                            (name, index) => (
                              <CopyBox key={index} text={name} />
                            )
                          )}
                        </div>
                      </div>
                      <div className="mt-6">
                        <Label>Public DNS Zone Forwarders</Label>
                        <div className="flex flex-wrap">
                          {activeElement?.dnsConfiguration?.government?.publicDnsForwarderNames?.map(
                            (name, index) => (
                              <CopyBox key={index} text={name} />
                            )
                          )}
                        </div>
                      </div>
                    </TabsContent>
                  )}

                  {(activeElement?.dnsConfiguration?.china?.subresourceNames?.length ?? 0) > 0 && (
                    <TabsContent value="china">
                      <div className="mt-6">
                        <Label>Sub-Resource Names</Label>
                        <div className="flex flex-wrap">
                          {activeElement?.dnsConfiguration?.china?.subresourceNames?.map(
                            (name, index) => (
                              <CopyBox key={index} text={name} />
                            )
                          )}
                        </div>
                      </div>
                      <div className="mt-6">
                        <Label>Private DNS Zone Names</Label>
                        <div className="flex flex-wrap">
                          {activeElement?.dnsConfiguration?.china?.privateDnsZoneNames?.map(
                            (name, index) => (
                              <CopyBox key={index} text={name} />
                            )
                          )}
                        </div>
                      </div>
                      <div className="mt-6">
                        <Label>Public DNS Zone Forwarders</Label>
                        <div className="flex flex-wrap">
                          {activeElement?.dnsConfiguration?.china?.publicDnsForwarderNames?.map(
                            (name, index) => (
                              <CopyBox key={index} text={name} />
                            )
                          )}
                        </div>
                      </div>
                    </TabsContent>
                  )}
                </Tabs>
              </CardContent>
            </Card>
          </div>
        )}
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
