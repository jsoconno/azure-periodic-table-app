export function infracodebaseUrl(placement: 'table' | 'service' | 'code_examples') {
  return `https://infracodebase.com/?utm_source=azure_periodic_table&utm_medium=referral&utm_campaign=${placement}`;
}

export const siteConfig = {
  title: 'Infracodebase',
  url: 'https://www.azureperiodictable.com/',
  github: 'https://github.com/jsoconno/azure-periodic-table-app',
  twitter: 'https://twitter.com/reillyjodonnell',
  linkedin: 'https://www.linkedin.com/in/justin-o-connor-67376483/',
};

export const socialConfig = {
  tweet: encodeURIComponent('Azure Periodic Table by Infracodebase ' + siteConfig.url),
  twitter: 'https://twitter.com/intent/tweet?text=',
  linkedin: 'https://www.linkedin.com/shareArticle?mini=true&url=' + encodeURIComponent(siteConfig.url),
};
