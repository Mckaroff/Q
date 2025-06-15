import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Quartz 4",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "plausible",
    },
    locale: "ru-RU",
    baseUrl: "quartz.jzhao.xyz",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "Inter",
        body: "IBM Plex Mono",
        code: "Fira Mono",
      },
      colors: {
        lightMode: {
          light: "#0d2733",        // Фон страниц (тёмно-бирюзовый)
          lightgray: "#12343b",    // Карточки, блоки (слегка светлее)
          gray: "#256370",         // Границы/серый
          darkgray: "#b3dbe6",     // Светлые подписи, второстепенный текст
          dark: "#eaf4f6",         // Белый текст/основной текст
          secondary: "#2ebdba",    // Акцент (кнопки, ссылки)
          tertiary: "#0d6377",     // Мелкие детали, иконки
          highlight: "#2e8c8b",    // Подсветка элементов
          textHighlight: "#1f444b" // Выделение текста
        },
        darkMode: {
          light: "#0d2733",
          lightgray: "#12343b",
          gray: "#256370",
          darkgray: "#b3dbe6",
          dark: "#eaf4f6",
          secondary: "#2ebdba",
          tertiary: "#0d6377",
          highlight: "#2e8c8b",
          textHighlight: "#1f444b"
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
