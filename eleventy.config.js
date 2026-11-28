const MarkdownIt = require("markdown-it");

module.exports = function (eleventyConfig) {
  // Rich-text fields in the CMS are stored as Markdown. These filters render
  // them in the Nunjucks templates (Markdown-it is already Eleventy's engine).
  const markdown = new MarkdownIt({ html: true });
  eleventyConfig.addFilter("markdown", (content) => markdown.render(content || ""));
  eleventyConfig.addFilter("markdownInline", (content) => markdown.renderInline(content || ""));

  // Assets, favicons, robots.txt and the CMS admin app are copied as-is.
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.addPassthroughCopy({
    "node_modules/@sveltia/cms/dist/sveltia-cms.js": "admin/sveltia-cms.js"
  });
  eleventyConfig.addPassthroughCopy({ "src/apple-touch-icon.png": "apple-touch-icon.png" });
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });

  // Pages that have not been migrated to the CMS yet are copied unchanged.
  // They keep their original filenames so existing links continue to work.
  // Ignore them as templates so Eleventy does not also rewrite them under
  // /legacy/; the passthrough copy below is the only output they need.
  eleventyConfig.ignores.add("src/legacy/**");
  eleventyConfig.addPassthroughCopy({ "src/legacy": "." });

  // The CMS admin page is a static shell, not an Eleventy template.
  eleventyConfig.ignores.add("src/admin/**");

  // A small date filter for the footer.
  eleventyConfig.addShortcode("year", () => new Date().getFullYear());

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data"
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk"
  };
};
