export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.ignores.add("src/admin/**");

  const fr = (options) => (value) =>
    new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", ...options }).format(new Date(value));

  // « 12 décembre 2026 »
  eleventyConfig.addFilter("dateLongue", fr({ day: "numeric", month: "long", year: "numeric" }));
  // « sam. 12 déc. »
  eleventyConfig.addFilter("dateCourte", fr({ weekday: "short", day: "numeric", month: "short" }));
  eleventyConfig.addFilter("dateIso", (value) => new Date(value).toISOString().slice(0, 10));

  // Article à la une : le plus récent coché « à la une », sinon le plus récent tout court
  eleventyConfig.addFilter("aLaUne", (articles) => (articles || []).find((a) => a.data.une) || (articles || [])[0]);

  eleventyConfig.addFilter("parType", (items, type) => (items || []).filter((i) => i.data.type === type));

  // Articles du Journal, du plus récent au plus ancien
  eleventyConfig.addCollection("articles", (api) =>
    api.getFilteredByGlob("src/journal/*.md").sort((a, b) => b.date - a.date)
  );

  // Dates d'agenda à venir, de la plus proche à la plus lointaine
  eleventyConfig.addCollection("agendaAVenir", (api) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return api
      .getFilteredByGlob("src/agenda/*.md")
      .filter((item) => new Date(item.data.date) >= today)
      .sort((a, b) => new Date(a.data.date) - new Date(b.data.date));
  });

  eleventyConfig.addCollection("agendaPasse", (api) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return api
      .getFilteredByGlob("src/agenda/*.md")
      .filter((item) => new Date(item.data.date) < today)
      .sort((a, b) => new Date(b.data.date) - new Date(a.data.date));
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
