/*
 * 数据兼容入口。
 * 具体内容请编辑 pages/、brands/ 或 schedule/ 下的对应文件；本文件只负责组装渲染层需要的数据形状。
 */
(() => {
  const source = window.MIU_ARCHIVE_CONTENT;
  const brandSections = Object.values(source.brands);
  const brandPartners = brandSections.flatMap(section => section.partners || (section.partner ? [section.partner] : []));
  const brandMaterials = brandSections.flatMap(section => section.materials || []);
  const eventSections = Object.values(source.events || {});
  const eventMaterials = eventSections.flatMap(section => section.materials || []);
  const pageMaterials = Object.values(source.pages).flatMap(page => (
    page && !Array.isArray(page) && Array.isArray(page.materials) ? page.materials : []
  ));

  window.MIU_ARCHIVE_DATA = {
    updatedAt: source.meta.updatedAt,
    brandPartners,
    artist: source.pages.artist,
    screenWorks: source.pages.works,
    events: source.pages.schedule?.events || [],
    materials: [...brandMaterials, ...eventMaterials, ...pageMaterials],
    upcoming: source.pages.upcoming || [],
    hashtags: source.pages.hashtags || []
  };
})();
