// أنواع لملف الرسومات المشترك studio/tech-news/icons.js (نفس الرسومات بالضبط في القالبين).
declare module "*/tech-news/icons.js" {
  export const C: Record<string, string>;
  export function icon(name: string, color?: string): string;
  export function hero(name: string): string;
  export const ICON_NAMES: string[];
}
