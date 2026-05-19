/** 四种关系模式 */
export const SPACE_MODES = [
  { id: "couple", label: "情侣", icon: "💕", color: "rose" },
  { id: "bestie", label: "闺蜜", icon: "🌸", color: "lavender" },
  { id: "family", label: "家人", icon: "🏠", color: "warm" },
  { id: "brother", label: "兄弟", icon: "⚽", color: "sky" },
] as const;

export type SpaceMode = (typeof SPACE_MODES)[number]["id"];

/** 每种模式的主题色映射 */
export const MODE_THEME_COLORS: Record<SpaceMode, string> = {
  couple: "#F06292",
  bestie: "#B39DDB",
  family: "#FFAB76",
  brother: "#64B5F6",
};

/** 每种模式的预设标签 */
export const MODE_PRESET_TAGS: Record<SpaceMode, { name: string; icon: string }[]> = {
  couple: [
    { name: "约会", icon: "💕" },
    { name: "旅行", icon: "✈️" },
    { name: "纪念日", icon: "🎂" },
    { name: "日常", icon: "🏠" },
    { name: "惊喜", icon: "🎁" },
    { name: "美食", icon: "🍰" },
    { name: "电影", icon: "🎞️" },
    { name: "和解", icon: "🤝" },
    { name: "其他", icon: "✨" },
  ],
  bestie: [
    { name: "旅行", icon: "🗺️" },
    { name: "聚餐", icon: "🍽️" },
    { name: "日常", icon: "📝" },
    { name: "游戏", icon: "🎮" },
    { name: "电影", icon: "🎬" },
    { name: "运动", icon: "⚽" },
    { name: "学习", icon: "📚" },
    { name: "八卦", icon: "☕" },
    { name: "其他", icon: "✨" },
  ],
  family: [
    { name: "聚会", icon: "👨‍👩‍👧" },
    { name: "旅行", icon: "🚗" },
    { name: "节日", icon: "🎉" },
    { name: "成长", icon: "🌱" },
    { name: "美食", icon: "🍜" },
    { name: "日常", icon: "☀️" },
    { name: "健康", icon: "💪" },
    { name: "其他", icon: "✨" },
  ],
  brother: [
    { name: "运动", icon: "⚽" },
    { name: "游戏", icon: "🎮" },
    { name: "旅行", icon: "🗺️" },
    { name: "聚餐", icon: "🍻" },
    { name: "电影", icon: "🎬" },
    { name: "日常", icon: "📝" },
    { name: "奋斗", icon: "💪" },
    { name: "其他", icon: "✨" },
  ],
};

/** 邀请码长度 */
export const INVITE_CODE_LENGTH = 6;
