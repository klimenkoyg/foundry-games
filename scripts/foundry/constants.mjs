export const MODULE_ID = "ssl_tavern_games";

export const SETTINGS = {
  tables: "tables",
  secrets: "secrets",
  defaultTheme: "defaultTheme",
  themeOverride: "themeOverride",
  chatRolls: "chatRolls",
  botDelay: "botDelay",
  animations: "animations",
  sounds: "sounds",
  announce: "announce",
  lastGame: "lastGame",
  updateCheck: "updateCheck",
  updateState: "updateState",
};

export const THEMES = ["tavern", "parchment"];

export const QUERY = {
  action: `${MODULE_ID}.action`,
  private: `${MODULE_ID}.private`,
  sync: `${MODULE_ID}.sync`,
};

/** Форма для идей (Google Форма): кнопка «Предложить идею» у ведущего в «Таверне». Пусто — кнопки нет. */
export const IDEAS_URL = "https://forms.gle/FuMwJ2JzSn3DHCTc7";

/** Сколько последних событий стола хранится для журнала. */
export const EVENT_LIMIT = 60;

export const tpl = (path) => `modules/${MODULE_ID}/templates/${path}`;
