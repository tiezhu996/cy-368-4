export const REQUEST_MESSAGES = {
  overviewFallback: "已加载本地运营样例，后端联通后会自动展示实时数据。",
  healthPath: "/api/health",
};

export const TABLE_MESSAGES = {
  noRecords: "暂无运营任务记录。",
  noRecordsForModule: (title: string) => `当前没有「${title}」模块的相关记录。`,
  emptyHint: "点击上方其他功能卡片可切换查看，再次点击已选中卡片可取消筛选。",
};
