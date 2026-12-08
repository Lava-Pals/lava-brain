import { h } from "preact"
import { transformLink } from "@quartz-community/utils"

/** @type {import("@quartz-community/types").QuartzComponentConstructor} */
export const AuthorByline = () => {
  /** @type {import("@quartz-community/types").QuartzComponent} */
  const AuthorByline = ({ fileData, allFiles, displayClass }) => {
    const frontmatter = fileData.frontmatter
    const value =
      frontmatter?.authors ?? frontmatter?.author ?? frontmatter?.Authors ?? frontmatter?.Author
    const authors = (Array.isArray(value) ? value : [value])
      .filter((author) => typeof author === "string")
      .map((author) => author.trim())
      .filter(Boolean)

    if (authors.length === 0) return null

    const allSlugs = allFiles.flatMap((file) => (file.slug ? [file.slug] : []))
    return h(
      "p",
      { class: ["author-byline", displayClass].filter(Boolean).join(" ") },
      "✏️ ",
      authors.map((author, index) => {
        const wikilink = /^\[\[([^\]]+)\]\]$/.exec(author)
        const [target, alias] = (wikilink?.[1] ?? author).split("|")
        const label = alias?.trim() || target.split("#")[0].split("/").pop()
        return h(
          "span",
          { key: index },
          index > 0 ? ", " : "",
          h(
            "a",
            {
              class: "internal",
              href: transformLink(fileData.slug, target.trim(), {
                strategy: "shortest",
                allSlugs,
              }),
            },
            label,
          ),
        )
      }),
    )
  }

  AuthorByline.css = `.author-byline { margin: 0 0 1rem; color: var(--darkgray); }`
  return AuthorByline
}
