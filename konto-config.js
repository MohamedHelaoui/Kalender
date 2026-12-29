// Gemeinsames Konto für Quran, Mutun und Kalender (Supabase-Projekt "quran-app", Tabelle planner_docs).
// Die Schlüssel sind öffentliche "publishable" Schlüssel und dürfen im Browser stehen.
// Geschützt sind die Daten durch Row Level Security: Jede Person sieht nur ihre eigenen Einträge.
window.SUPABASE_CONFIG = {
  url: "https://vrvpqfchiihovgmlqngl.supabase.co",
  key: "sb_publishable_TgH8dqDjyUgw150Pv9_yQg_39_OXj7G"
};
// Altes Projekt "semesterplaner": wird nur noch einmal gelesen, um den Kalender zu übernehmen.
window.SUPABASE_OLD = {
  url: "https://xjmkczeuuoirhomonqvd.supabase.co",
  key: "sb_publishable_iwykPXz26_w_ENXvzAAtrA_6Y-abCqk"
};
