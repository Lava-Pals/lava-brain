---
categories:
  - "[[Guides]]"
tags:
  - meta
---
This guide teaches you how to run the Lava Brains website locally to assist with contributions.
## Pre-requisites

- [Node.js](https://nodejs.org/en/download)
- `npm` (which is included with Node)

## Setup Quartz

**1. Open the Terminal**

On Windows 11, you can do this by right clicking the empty space while inside of the `lava-brain` folder.

![[windows-open-terminal-3cvlac.webp]]
2. Install dependencies

```sh
npm i
```

3. Install the Quartz plugins

```sh
npx quartz plugin install --from-config
```


## Preview the Site

With Quartz ready to go, you can preview the site at any time with: 

```sh
npx quartz build --serve
```

Your site is now running locally at http://localhost:8080!

Most changes you make to the vault will be reflected in real-time.

## Troubleshooting

Check out the [Troubleshooting](https://quartz.jzhao.xyz/troubleshooting) page in the Quartz documentation!