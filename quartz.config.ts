import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Curiosity Garden",
    pageTitleSuffix: " | Curiosity Garden",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "umami",
    },
    locale: "en-US",
    baseUrl: "venkateshdas.github.io/BeCurious",
    ignorePatterns: ["private", "templates", "drafts", ".obsidian", "*.canvas"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "IBM Plex Sans",
        body: "IBM Plex Sans",
        code: "IBM Plex Mono",
      },
      colors: {
        lightMode: {
          light: "#fbfbf9",
          lightgray: "#e2e3dc",
          gray: "#666d7d",
          darkgray: "#383e4a",
          dark: "#111318",
          secondary: "#1a44d1",
          tertiary: "#1436aa",
          highlight: "rgba(26, 68, 209, 0.08)",
          textHighlight: "rgba(26, 68, 209, 0.16)",
        },
        darkMode: {
          light: "#0c0e13",
          lightgray: "#232938",
          gray: "#8891a5",
          darkgray: "#c9d0de",
          dark: "#f2f4f8",
          secondary: "#7ea1ff",
          tertiary: "#9bb7ff",
          highlight: "rgba(126, 161, 255, 0.14)",
          textHighlight: "rgba(126, 161, 255, 0.24)",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      Plugin.CustomOgImages(),
    ],
  },
}

export default config
