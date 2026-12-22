export const LANGS = ["fr", "en"] as const;
export type Lang = (typeof LANGS)[number];
export const isLang = (value: string): value is Lang => (LANGS as readonly string[]).includes(value);

const LESSONS = { fr: "lecons", en: "lessons" };
const PROGRESS = { fr: "progression", en: "progress" };

export const homePath = (lang: Lang) => `/${lang}/`;
export const lessonPath = (lang: Lang, id: string) => `/${lang}/${LESSONS[lang]}/${id}/`;
export const progressPath = (lang: Lang) => `/${lang}/${PROGRESS[lang]}/`;
export const lessonsSegment = (lang: Lang) => LESSONS[lang];
export const progressSegment = (lang: Lang) => PROGRESS[lang];

const fr = {
  tagline: "Apprenez à dessiner jusqu’à finir votre propre illustration.",
  intro: "Du premier trait au projet complet, à votre rythme. Vous apprenez, vous dessinez, vous vérifiez vous-même.",
  start: "Commencer une leçon",
  path: "Parcours",
  progress: "Ma progression",
  mainNav: "Navigation principale",
  skip: "Aller au contenu",
  pathIntro: "Chaque module se termine par un travail que vous gardez. Les leçons arrivent module par module.",
  soon: "En préparation",
  inLesson: "Dans cette leçon",
  prerequisites: "Avant cette leçon",
  prerequisiteDone: "pratiqué",
  prerequisiteTodo: "pas encore pratiqué",
  reviewed: "Relu par IA à partir des sources citées, non relu par un expert.",
  noDiploma: "Aucun diplôme n’est délivré.",
  storageNote: "Votre progression reste dans ce navigateur. Elle n’est envoyée nulle part.",
  levels: { none: "Pas commencée", discovered: "Découverte", practiced: "Pratiquée", selfAssessed: "Auto-évaluée" },
  levelHelp: "« Découverte » veut dire que vous avez ouvert la leçon. Elle devient « Pratiquée » quand vous déclarez l’exercice fait, puis « Auto-évaluée » quand tous les critères sont atteints deux fois, à trois jours d’écart au moins.",
  practiced: "J’ai fait l’exercice",
  practicedDone: "Exercice fait",
  yes: "Oui",
  no: "Non",
  answered: (n: number, total: number) => `${n} réponse${n > 1 ? "s" : ""} sur ${total}`,
  save: "Enregistrer mon évaluation",
  toFix: (n: number) => (n === 0 ? "Tous les critères sont atteints" : `${n} point${n > 1 ? "s" : ""} à corriger`),
  saved: "Évaluation enregistrée.",
  saveFailed: "Le navigateur refuse l’enregistrement. Votre progression sera perdue à la fermeture de la page.",
  again: "Refaire une évaluation",
  secondWait: (date: string) => `Pour confirmer, refaites l’exercice à partir du ${date}, sans relire la leçon.`,
  secondNow: "C’est le moment de la seconde évaluation. Refaites l’exercice sans relire la leçon. Votre premier résultat s’affichera après.",
  confirmed: "Compétence auto-évaluée et confirmée.",
  history: "Vos évaluations",
  progressEmpty: "Vous n’avez pas encore ouvert de leçon.",
  transferTitle: "Changer d’appareil",
  transferIntro: "Enregistrez votre progression dans un fichier, puis ouvrez-le sur l’autre appareil. Rien n’est effacé : les deux progressions sont réunies.",
  exportLabel: "Enregistrer dans un fichier",
  importLabel: "Ouvrir un fichier",
  importOk: "Progression ajoutée.",
  importBad: "Ce fichier n’est pas une progression CreativeVerse. Rien n’a été modifié.",
  clear: "Effacer ma progression",
  clearConfirm: "Effacer toute la progression de ce navigateur ? Cette action est définitive.",
  box: {
    label: "Boîte en perspective à manipuler",
    help: "Déplacez un point bleu, à la souris, au doigt ou avec les flèches du clavier. Les arêtes rouges sont cachées.",
    v1: "Point de fuite V1", v2: "Point de fuite V2", edge: "Arête proche de la boîte",
    top: "La boîte est sous l’horizon : on voit le dessus.",
    under: "La boîte est au-dessus de l’horizon : on voit le dessous.",
    none: "L’horizon traverse la boîte : ni dessus, ni dessous.",
  },
};

export type Dictionary = typeof fr;

const en: Dictionary = {
  tagline: "Learn to draw, all the way to your own finished illustration.",
  intro: "From your first line to a complete project, at your own pace. You learn, you draw, you check your own work.",
  start: "Start a lesson",
  path: "Path",
  progress: "My progress",
  mainNav: "Main navigation",
  skip: "Skip to content",
  pathIntro: "Each module ends with a piece of work you keep. Lessons are added one module at a time.",
  soon: "In preparation",
  inLesson: "In this lesson",
  prerequisites: "Before this lesson",
  prerequisiteDone: "practiced",
  prerequisiteTodo: "not practiced yet",
  reviewed: "Reviewed by AI against the cited sources, not reviewed by an expert.",
  noDiploma: "No diploma is awarded.",
  storageNote: "Your progress stays in this browser. It is not sent anywhere.",
  levels: { none: "Not started", discovered: "Discovered", practiced: "Practiced", selfAssessed: "Self-assessed" },
  levelHelp: "“Discovered” means you opened the lesson. It becomes “Practiced” when you say the exercise is done, then “Self-assessed” when you meet every criterion twice, at least three days apart.",
  practiced: "I did the exercise",
  practicedDone: "Exercise done",
  yes: "Yes",
  no: "No",
  answered: (n, total) => `${n} of ${total} answered`,
  save: "Save my check",
  toFix: (n) => (n === 0 ? "All criteria met" : `${n} point${n > 1 ? "s" : ""} to fix`),
  saved: "Check saved.",
  saveFailed: "Your browser refuses to save. Your progress will be lost when you close this page.",
  again: "Check again",
  secondWait: (date) => `To confirm, repeat the exercise from ${date}, without rereading the lesson.`,
  secondNow: "Time for your second check. Repeat the exercise without rereading the lesson. Your first result will show afterwards.",
  confirmed: "Skill self-assessed and confirmed.",
  history: "Your checks",
  progressEmpty: "You have not opened a lesson yet.",
  transferTitle: "Change device",
  transferIntro: "Save your progress to a file, then open it on the other device. Nothing is erased: both sets of progress are combined.",
  exportLabel: "Save to a file",
  importLabel: "Open a file",
  importOk: "Progress added.",
  importBad: "This file is not a CreativeVerse progress file. Nothing was changed.",
  clear: "Erase my progress",
  clearConfirm: "Erase all progress in this browser? This cannot be undone.",
  box: {
    label: "Perspective box to manipulate",
    help: "Move a blue point with the mouse, your finger or the arrow keys. Red edges are hidden.",
    v1: "Vanishing point V1", v2: "Vanishing point V2", edge: "Near edge of the box",
    top: "The box is below the horizon: you see its top.",
    under: "The box is above the horizon: you see its underside.",
    none: "The horizon crosses the box: neither top nor underside.",
  },
};

export const dictionaries: Record<Lang, Dictionary> = { fr, en };
