export function infracodebaseUrl(placement: 'table' | 'code_examples') {
  return `https://infracodebase.com/?utm_source=azure_periodic_table&utm_medium=referral&utm_campaign=${placement}`;
}

export const siteConfig = {
  title: 'Infracodebase',
  url: 'https://azureperiodictable.com/',
  github: 'https://github.com/jsoconno/azure-periodic-table-app',
  twitter: 'https://twitter.com/reillyjodonnell',
  linkedin: 'https://www.linkedin.com/in/justin-o-connor-67376483/',
};

export const socialConfig = {
  tweet: encodeURIComponent('Azure Periodic Table by Infracodebase ' + siteConfig.url),
  twitter: 'https://twitter.com/intent/tweet?text=',
  linkedin: 'https://www.linkedin.com/shareArticle?mini=true&url=' + encodeURIComponent(siteConfig.url),
};

export const colorConfig = {
  gray: 'bg-gray-500',
  red: 'bg-red-500',
  orange: 'bg-orange-500',
  yellow: 'bg-yellow-500',
  lime: 'bg-lime-500',
  green: 'bg-green-500',
  cyan: 'bg-cyan-500',
  blue: 'bg-blue-500',
  indigo: 'bg-indigo-500',
  violet: 'bg-violet-500',
  fuchsia: 'bg-fuchsia-500',
  pink: 'bg-pink-500',
  rose: 'bg-rose-500',
};
