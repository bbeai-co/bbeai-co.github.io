import design from './config/design.js';

export default function (eleventyConfig) {
  eleventyConfig.addGlobalData('design', design);
  eleventyConfig.addWatchTarget('./config/');
  eleventyConfig.addPassthroughCopy({ 'src/assets': 'assets' });
  eleventyConfig.addFilter('take', (items, count) => items.slice(0, count));
  eleventyConfig.addFilter('currentSection', (url, section) => section === '/' ? url === '/' : url.startsWith(section));
  eleventyConfig.addCollection('projects', api => api.getFilteredByTag('project')
    .filter(item => !item.data.draft)
    .sort((a, b) => (a.data.order ?? 100) - (b.data.order ?? 100)));
  eleventyConfig.addCollection('resources', api => api.getFilteredByTag('resource')
    .filter(item => !item.data.draft)
    .sort((a, b) => (a.data.order ?? 100) - (b.data.order ?? 100)));
  eleventyConfig.addPreprocessor('drafts', 'md,njk', data => {
    if (data.draft) return false;
  });
  return {
    dir: { input: 'src', output: '_site', includes: '_includes', data: '_data' },
    templateFormats: ['md', 'njk'],
    markdownTemplateEngine: 'njk',
    htmlTemplateEngine: 'njk'
  };
}
