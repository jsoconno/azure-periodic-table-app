# Azure Periodic Table by Infracodebase

The Azure Periodic Table is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app). This application serves as an interactive and intuitive way to explore Azure resources. It offers details about each service, their naming restrictions and conventions, and provides useful code snippets in Terraform. Whether you are new to Azure or an experienced user, this project aims to be a helpful reference for managing and provisioning Azure resources.

## Pre-requisites

- Node.js 22.x
- Yarn Classic 1.22.x

If you don't have Yarn installed, you can install it by following the instructions on the official [Yarn website](https://classic.yarnpkg.com/en/docs/install), or install it via npm:

```bash
npm install -g yarn
```

## Installation

Before starting the server, install the necessary dependencies. Navigate to the project directory and run:

```bash
yarn install --frozen-lockfile
```

## Getting Started

After installing the dependencies, you can start the development server:

```bash
yarn dev
```

Open http://localhost:3000 with your browser to see the result.

You can start editing the page by modifying app/page.tsx. The page auto-updates as you edit the file.

This project uses [next/font](https://nextjs.org/docs/pages/building-your-application/optimizing/fonts) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn/foundations/about-nextjs) - an interactive Next.js tutorial.
  You can check out the Next.js GitHub repository - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy this Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/pages/building-your-application/deploying) for more details.

## Deploy with Docker

This guide will walk you through the steps to deploy this application using Docker.

### Prerequisites

Before you start, ensure you have the following installed:

- [Docker](https://docs.docker.com/engine/install/) - Download and install Docker for your operating system.

### Getting Started

1. Clone the docker image:

```bash
docker pull onwardplatforms/azure-periodic-table-dockerversion
```
2. Once you pulled the image, use the below command to check the docker images

```bash
docker images
```
3. Once the image shows up, it's time to run the image on your docker engine.

```bash
docker run -d -p 3000:3000 <docker-imageid>
```
4. Please use the below command to verify the DockerImage is running sucessfully.

```bash
docker ps -a
```


## Service chat

Set `OPENAI_API_KEY` in the server environment. For Vercel deployments, configure
`UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for one shared Redis database.
The API reserves capacity before contacting OpenAI. It admits five questions per
visitor IP per clock minute and 20 per IP per UTC day. The OpenAI key’s monthly hard limit bounds total model spend.
Each question is limited to 1,200 characters and each answer to 600 tokens.
Chat returns HTTP 503 when it cannot check the shared counters. Loopback-only
local development uses in-memory counters when Redis credentials are absent.

## Azure catalog sources

The catalog uses [Microsoft’s Azure architecture icons](https://learn.microsoft.com/en-us/azure/architecture/icons/) and links each new resource to its Azure Resource Manager reference. Related resources can share a service icon. Naming references include the [Azure Verified Modules naming utility v0.3.0](https://github.com/Azure/terraform-azure-avm-utl-naming/tree/v0.3.0) and the [Cloud Adoption Framework abbreviations](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/azure-best-practices/resource-abbreviations). The service page identifies directory-specific abbreviations and lists the naming module key when available.

## Weekly catalog maintenance

The Update Code Snippets workflow runs Sundays at 06:17 UTC and can also be dispatched on main. It refreshes paired ARM and Bicep schema excerpts from Microsoft Learn and updates the Private Link DNS snapshot. When Learn publishes illustrative JSON with comments or ellipses, the run lists the affected resources and retains their previous examples. Curated templates stay intact. The workflow checks Terraform resource and data source blocks against the current AzureRM 4.x and AzAPI 2.x schemas, builds the site, and runs an MCP client against that build.

A successful refresh opens or updates the bot's catalog PR and attaches its exact commit SHA to the Actions run. The separate reviewer runs `python3 scripts/review-catalog-refresh.py` from trusted main with its own GitHub identity. It checks the bot author, exact tested commit, parent commit, file scope and PR checks before approving and merging. Reviewers can stop a merge by requesting changes. New services, editorial changes and curated example rewrites receive a separate review.
