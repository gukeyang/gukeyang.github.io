// 归档、分类、标签（含各自详情页）不显示顶部大图，保持简洁。
// 其他页面仍可通过 front-matter 的 top_img 显示顶部图。
hexo.extend.filter.register('template_locals', (locals) => {
  const dirs = [
    hexo.config.archive_dir || 'archives',
    hexo.config.category_dir || 'categories',
    hexo.config.tag_dir || 'tags',
  ].map((dir) => String(dir).replace(/^\/+|\/+$/g, ''));

  const path = String(locals.path || '').replace(/^\/+/, '');
  if (dirs.some((dir) => path === dir || path.startsWith(`${dir}/`))) {
    locals.page.top_img = false;
  }

  return locals;
});
