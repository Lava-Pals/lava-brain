---
categories:
  - "[[Guides]]"
tags:
  - meta
---
## Pre-requisities

- A Git Client
	- Recommended: [GitHub Desktop](https://desktop.github.com) OR [Lazygit](https://github.com/jesseduffield/lazygit)
- [Obsidian](https://obsidian.md)

## Clone the Repository

Terminal
```sh
git clone https://github.com/Lava-Pals/lava-brain.git
cd lava-brain
```

GitHub Desktop
1. File -> Clone Repository
2. Switch to the URL tab and enter `https://github.com/Lava-Pals/lava-brain.git`
## Open in Obsidian

1. Under `Open folder as vault`, click **Open**
2. Select the **content** folder underneath your clone.

## Make your Changes

Through Obsidian, you can now see all the markdown notes that are used to power the website!

### Creating a New User Guide

1. Create a new note underneath `content/guides`
2. Click **Insert template** and pick the user guide template.

 ![[insert-template-yvye3t.webp]]
 
> [!TIP]
> Most actions can be accessed through the Command Palette - bound to `Ctrl` + `P`.
## Preview Locally

Lava Brain uses [Quartz](https://quartz.jzhao.xyz) to turn the Obsidian Vault into a website. To see how your changes will look on the live website before contributing, see [[Previewing Locally]].

## Contributing

1. Commit your Changes

**GitHub Desktop**

Write a summary of your changes into the `Summary` box. If you need to include more details, use the `Description` box.

2. Push your changes

Push your changes to get them online. When pushing for the first time, a modal should appear asking if you want to create a fork:

> [!EXAMPLE]- Screenshot
> ![[ghd-fork-request-syptlk.webp]]

Click `Fork this repository`. This creates a place for your changes to go, without them instantly being pushed to the main repository.

3. Create a pull request

Ready to contribute? Before changes are included, they'll need to be reviewed. To prepare for this, you'll need to open a pull request.

If you've made any more changes, make sure to push them now.

**GitHub Desktop**

1. `Branch -> Create a pull request`

> [!EXAMPLE]- Example
> ![[ghd-pull-request-0u6fvu.webp]]

2. Fill in the title and description to describe the changes you've made.

> [!EXAMPLE]- Example
> ![[gh-pull-request-zxfrst.webp]]

3. If your changes are ready to be merged into the site, click **Create a pull request**. Otherwise, click **▼ Create draft pull request**, and you can make changes until your ready.