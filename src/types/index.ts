// 便笺类型定义

/** 便笺基础类型 */
export interface NoteItem {
  /** 便笺唯一标识 */
  id: string;
  /** 便笺标题 */
  title: string;
  /** 便笺正文内容 */
  content: string;
  /** 便笺创建时间戳 */
  createdAt: number;
  /** 便笺最后更新时间戳 */
  updatedAt: number;
}

/** 主界面左侧展示类型 note: 便笺 directory: 目录 */
export type SidebarMode = "note" | "directory";
