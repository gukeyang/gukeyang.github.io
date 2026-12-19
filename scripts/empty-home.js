// 无文章时 Hexo 不生成首页，这里兜底生成一个空首页；有文章时不干预。
hexo.extend.generator.register('empty-home', function (locals) {
  if (locals.posts && locals.posts.length > 0) return [];
  return {
    path: 'index.html',
    layout: ['index'],
    data: {
      posts: { data: [] },
      total: 1,
      current: 1,
      current_url: '',
      prev: 0,
      prev_link: '',
      next: 0,
      next_link: '',
      __index: true
    }
  };
});
