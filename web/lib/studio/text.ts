import type { Lang } from "@/lib/i18n";
import type { LayerKind, Refusal } from "./document";
import type { ExerciseId, StudioId } from "./exercises";

export const TOOLS = ["brush", "eraser", "fill", "picker", "ellipse", "hand"] as const;
export type Tool = (typeof TOOLS)[number];
type CheckText = { ask: string; found: (value: number) => string; fix: string };
type StudioText = {
  title: string; intro: string; limits: string; open: string; fromLesson: string; backToLesson: string;
  names: Record<StudioId, string>; about: Record<StudioId, string>;
  loading: string; canvas: string; keys: string;
  tools: Record<Tool, string>; toolsLabel: string; settings: string; help: Record<Tool, string>;
  size: string; opacity: string; soft: string; pressure: string; tolerance: string;
  gray: string; grayOf: (n: number, v: number) => string; tone: string;
  ellipse: { width: string; height: string; x: string; y: string; turn: string; line: string; draw: string; bad: string };
  layers: string; layer: Record<LayerKind, string>; copy: string; active: string; visible: string; locked: string;
  add: string; duplicate: string; remove: string;
  undo: string; redo: string; view: string; fit: string; restart: string; restarted: string; exportPng: string;
  refused: Record<Refusal, string>;
  saving: string; saved: string; saveFailed: string; lost: string;
  at: (x: number, y: number, v: number) => string;
  steps: string; check: string; checkNote: string; result: (ok: number, total: number) => string; yes: string; no: string;
  exercise: Record<ExerciseId, { steps: string[]; checks: Record<string, CheckText> }>;
};

const fr: StudioText = {
  title: "Atelier",
  intro: "Un petit atelier de dessin en gris, pour faire les exercices sans rien installer. Chaque exercice s’ouvre avec le bon point de départ.",
  limits: "L’atelier sert aux exercices. Pour un projet complet, utilisez un logiciel de dessin comme Krita, qui est gratuit. Vos dessins restent dans ce navigateur : enregistrez-les en PNG pour les garder.",
  open: "Ouvrir",
  fromLesson: "Faire l’exercice 1 dans l’atelier",
  backToLesson: "Revoir la leçon",
  names: { "light-and-shadow": "Séparer lumière et ombre", "model-a-form": "Modeler un volume sans contour", "vary-edges": "Varier les contours", free: "Dessin libre" },
  about: {
    "light-and-shadow": "Construire une boule éclairée en cinq gris. L’image de départ est vide.",
    "model-a-form": "Poser quatre plans de gris dans la lumière, puis les fondre. La boule en deux gris est déjà là.",
    "vary-edges": "Perdre un bord et adoucir l’ombre au sol. La boule modelée est déjà là.",
    free: "Une image blanche de 1800 × 1200 px, sans consigne.",
  },
  loading: "Ouverture de l’atelier…",
  canvas: "Image de 1800 × 1200 px",
  keys: "Au clavier, dans l’image : flèches pour déplacer le curseur (avec Maj : 1 px), Espace pour appliquer l’outil. B pinceau, E gomme, G pot, I pipette, Ctrl+Z annuler. Maj + clic : trait droit depuis le dernier point.",
  tools: { brush: "Pinceau", eraser: "Gomme", fill: "Pot de peinture", picker: "Pipette", ellipse: "Ellipse", hand: "Déplacer la vue" },
  toolsLabel: "Outils",
  settings: "Réglages",
  help: {
    brush: "Peint sur le calque choisi.",
    eraser: "Rend le calque transparent : les calques du dessous apparaissent.",
    fill: "Remplit une zone d’un même gris, sur le calque choisi seulement.",
    picker: "Prend le gris visible à l’endroit touché.",
    ellipse: "Touchez l’image pour placer le centre, ou entrez les mesures. Tracez ensuite.",
    hand: "Quand l’image est agrandie, faites-la glisser.",
  },
  size: "Taille", opacity: "Opacité", soft: "Bord doux", pressure: "La pression du stylet règle l’opacité", tolerance: "Tolérance",
  gray: "Gris", grayOf: (n, v) => `Gris ${n}, V ${v}`, tone: "V du gris",
  ellipse: { width: "Largeur", height: "Hauteur", x: "Centre, depuis la gauche", y: "Centre, depuis le haut", turn: "Rotation, en degrés", line: "Trait seul, sans remplir", draw: "Tracer l’ellipse", bad: "Entrez des nombres : largeur et hauteur de 2 à 3000." },
  layers: "Calques", layer: { floor: "Sol", cast: "Ombre portée", ball: "Boule", lines: "Traits", layer: "Calque" }, copy: "copie",
  active: "Calque choisi", visible: "Visible", locked: "Transparence verrouillée",
  add: "Nouveau", duplicate: "Dupliquer", remove: "Supprimer",
  undo: "Annuler", redo: "Rétablir", view: "Affichage", fit: "Image entière", restart: "Recommencer", restarted: "Le point de départ est de retour. « Annuler » ramène votre dessin.", exportPng: "Enregistrer en PNG",
  refused: { hidden: "Ce calque est masqué. Rendez-le visible pour y dessiner.", locked: "La transparence de ce calque est verrouillée : cette partie ne peut pas changer." },
  saving: "Enregistrement…", saved: "Enregistré dans ce navigateur", saveFailed: "Le navigateur refuse l’enregistrement. Exportez votre dessin en PNG avant de quitter.",
  lost: "Le dessin gardé dans ce navigateur n’a pas pu être ouvert. Voici le point de départ.",
  at: (x, y, v) => `Point (${x}, ${y}) : V ${v}`,
  steps: "Étapes", check: "Mesurer mon image",
  checkNote: "L’atelier mesure ces points, sans le calque « Traits ». Il ne juge pas votre dessin : le reste se vérifie à l’œil, dans la leçon.",
  result: (ok, total) => `${ok} ${ok > 1 ? "points atteints" : "point atteint"} sur ${total}.`, yes: "Atteint.", no: "À corriger.",
  exercise: {
    "light-and-shadow": {
      steps: [
        "Calque « Traits » : avec l’outil Ellipse et « Trait seul », tracez le cercle, 600 × 600 px, centre (700, 550). Puis l’ellipse du terminateur, 160 × 600 px, même centre, rotation 37.",
        "Calque « Sol » : pot de peinture, gris 7.",
        "Calque « Ombre portée » : ellipse pleine de 930 × 250 px, centre (1060, 820), gris 2. Puis 210 × 90 px, centre (700, 820), gris 1.",
        "Calque « Boule » : le cercle plein en gris 3, puis l’ellipse du terminateur pleine en gris 8. Avec le pot, remplissez en gris 8 l’espace du côté de la lampe.",
        "Masquez le calque « Traits » et plissez les yeux.",
      ],
      checks: {
        terminator: { ask: "La lumière et l’ombre propre sont à leur place sur la boule.", found: (v) => `${v} % de la boule, visé 98 %.`, fix: "Contrôlez le centre et la rotation de l’ellipse, puis le remplissage du côté de la lampe." },
        cast: { ask: "L’ombre portée part à l’opposé de la lampe, à V 38 au plus, sur un sol clair.", found: (v) => `V ${v} dans l’ombre.`, fix: "Retracez l’ellipse de 930 × 250 px sur son calque, et remplissez le sol en gris 7." },
        contact: { ask: "L’ombre de contact est visible sous la boule, à V 12 au plus.", found: (v) => `V ${v} au point (700, 858).`, fix: "Tracez-la en gris 1 après la grande ellipse, sur le même calque." },
        gap: { ask: "La lumière reste plus claire que l’ombre, d’au moins 24 points.", found: (v) => `Écart de ${v} points.`, fix: "Gardez V 38 au plus dans l’ombre et V 62 au moins dans la lumière." },
      },
    },
    "model-a-form": {
      steps: [
        "Calque « Sol » : pot, gris 4. Calque « Boule » : pot, gris 5 dans toute la lumière. Verrouillez la transparence de la boule.",
        "Toujours sur la boule : ellipse pleine en gris 6, 155 × 575 px, centre (620, 490), rotation 37. Remplissez au pot l’espace du côté de la lampe.",
        "De même en gris 7 : 135 × 510 px, centre (570, 450). Puis en gris 8 : 95 × 355 px, centre (510, 405). L’espace à remplir est alors très mince : passez l’affichage à 200 %.",
        "Dupliquez le calque, puis masquez « Traits ». Pinceau doux de 60 px, opacité 30 % : suivez chaque bord avec le gris d’un côté, puis avec le gris de l’autre, environ trois fois. Pour le terminateur, 30 px.",
        "Dans l’ombre, passez très légèrement du gris 4 le long du bord opposé à la lampe.",
      ],
      checks: {
        planes: { ask: "Les quatre gris de la lumière sont à 5 points au plus du tableau.", found: (v) => `Plus grand écart : ${v}.`, fix: "Lisez V aux quatre points de la leçon et reprenez le plus éloigné." },
        steps: { ask: "Aucune marche ne reste dans la lumière : V change de 7 points au plus sur 6 px.", found: (v) => `Plus grand saut : ${v}.`, fix: "Repassez le pinceau doux sur la marche, avec le gris de chaque côté." },
        shadow: { ask: "L’ombre propre reste à V 32 au plus.", found: (v) => `Au plus clair : V ${v}.`, fix: "Passez du gris 3 sur la lumière réfléchie : elle est trop forte." },
        outline: { ask: "Le bord de la boule se détache du fond, sauf aux bouts du terminateur.", found: (v) => `${v} % du bord.`, fix: "Vérifiez que le sol est en gris 4, puis le gris de la boule là où le bord se perd." },
      },
    },
    "vary-edges": {
      steps: [
        "Calque « Ombre portée » : pot, tolérance 5, gris 3, dans la grande ellipse et hors de la partie noire.",
        "Calque « Boule » : pinceau doux de 60 px, opacité 100 %, gris 3. Couvrez la lumière réfléchie, là où la boule touche l’ombre portée.",
        "Calque « Ombre portée » : gomme douce, opacité 30 %. 200 px au bout de l’ombre, en 5 à 8 passages, centrée sur le bord. Puis 40 px sur les deux longs côtés.",
        "Calque « Boule » : déverrouillez la transparence. Gomme douce de 20 px sur le bord droit, un ou deux passages. Verrouillez de nouveau.",
        "Réglez l’affichage à 25 % : la boule doit se lire du premier coup d’œil.",
      ],
      checks: {
        lost: { ask: "Le bord C est perdu : 5 points d’écart au plus entre la boule et son ombre portée.", found: (v) => `Écart de ${v}.`, fix: "Repassez du gris 3 des deux côtés." },
        contact: { ask: "L’ombre de contact est intacte, à V 12 au plus.", found: (v) => `V ${v} au point (700, 858).`, fix: "Retracez-la en gris 1 : 210 × 90 px, centre (700, 820), sur le calque « Ombre portée »." },
        fade: { ask: "Le bout de l’ombre passe du gris 3 au gris 4 sur 40 px au moins.", found: (v) => `${v} px.`, fix: "Retracez l’ellipse de 930 × 250 px en gris 3, puis l’ombre de contact, et gommez en 5 à 8 passages." },
        lit: { ask: "Le contour éclairé est net : 5 px au plus.", found: (v) => (v >= 50 ? "Bord introuvable." : `${v} px.`), fix: "Annulez les coups de gomme donnés du côté de la lampe." },
        turn: { ask: "Le passage de la lumière à l’ombre est fondu.", found: (v) => `Plus grand saut sur 6 px : ${v}, visé 10 au plus.`, fix: "Fondez le terminateur avec un pinceau doux de 30 px." },
      },
    },
  },
};

const en: StudioText = {
  title: "Studio",
  intro: "A small drawing studio in gray, to do the exercises without installing anything. Each exercise opens with the right starting point.",
  limits: "The studio is made for the exercises. For a complete project, use a drawing program such as Krita, which is free. Your drawings stay in this browser: save them as PNG to keep them.",
  open: "Open",
  fromLesson: "Do exercise 1 in the studio",
  backToLesson: "Back to the lesson",
  names: { "light-and-shadow": "Separate light and shadow", "model-a-form": "Model a form without outlines", "vary-edges": "Vary your edges", free: "Free drawing" },
  about: {
    "light-and-shadow": "Build a lit ball in five grays. The image starts empty.",
    "model-a-form": "Lay four planes of gray in the light, then blend them. The ball in two grays is already there.",
    "vary-edges": "Lose one edge and soften the shadow on the floor. The modeled ball is already there.",
    free: "A white image of 1800 × 1200 px, with no instructions.",
  },
  loading: "Opening the studio…",
  canvas: "Image of 1800 × 1200 px",
  keys: "With the keyboard, in the image: arrows to move the cursor (with Shift: 1 px), Space to apply the tool. B brush, E eraser, G fill, I picker, Ctrl+Z undo. Shift + click: straight line from the last point.",
  tools: { brush: "Brush", eraser: "Eraser", fill: "Fill", picker: "Color picker", ellipse: "Ellipse", hand: "Move the view" },
  toolsLabel: "Tools",
  settings: "Settings",
  help: {
    brush: "Paints on the chosen layer.",
    eraser: "Makes the layer transparent: the layers below show through.",
    fill: "Fills an area of a single gray, on the chosen layer only.",
    picker: "Takes the visible gray at the place you touch.",
    ellipse: "Touch the image to place the center, or enter the measurements. Then draw.",
    hand: "When the image is enlarged, drag it.",
  },
  size: "Size", opacity: "Opacity", soft: "Soft edge", pressure: "Pen pressure sets the opacity", tolerance: "Tolerance",
  gray: "Gray", grayOf: (n, v) => `Gray ${n}, V ${v}`, tone: "V of the gray",
  ellipse: { width: "Width", height: "Height", x: "Center, from the left", y: "Center, from the top", turn: "Rotation, in degrees", line: "Line only, no fill", draw: "Draw the ellipse", bad: "Enter numbers: width and height from 2 to 3000." },
  layers: "Layers", layer: { floor: "Floor", cast: "Cast shadow", ball: "Ball", lines: "Lines", layer: "Layer" }, copy: "copy",
  active: "Chosen layer", visible: "Visible", locked: "Transparency locked",
  add: "New", duplicate: "Duplicate", remove: "Delete",
  undo: "Undo", redo: "Redo", view: "View", fit: "Whole image", restart: "Start over", restarted: "The starting point is back. “Undo” brings your drawing back.", exportPng: "Save as PNG",
  refused: { hidden: "This layer is hidden. Make it visible to draw on it.", locked: "The transparency of this layer is locked: this part cannot change." },
  saving: "Saving…", saved: "Saved in this browser", saveFailed: "The browser refuses to save. Export your drawing as PNG before you leave.",
  lost: "The drawing kept in this browser could not be opened. Here is the starting point.",
  at: (x, y, v) => `Point (${x}, ${y}): V ${v}`,
  steps: "Steps", check: "Measure my image",
  checkNote: "The studio measures these points, without the “Lines” layer. It does not judge your drawing: check the rest by eye, in the lesson.",
  result: (ok, total) => `${ok} of ${total} points reached.`, yes: "Reached.", no: "To fix.",
  exercise: {
    "light-and-shadow": {
      steps: [
        "“Lines” layer: with the Ellipse tool and “Line only”, draw the circle, 600 × 600 px, center (700, 550). Then the ellipse of the terminator, 160 × 600 px, same center, rotation 37.",
        "“Floor” layer: fill, gray 7.",
        "“Cast shadow” layer: filled ellipse of 930 × 250 px, center (1060, 820), gray 2. Then 210 × 90 px, center (700, 820), gray 1.",
        "“Ball” layer: the filled circle in gray 3, then the filled ellipse of the terminator in gray 8. With the fill tool, fill the space on the lamp side with gray 8.",
        "Hide the “Lines” layer and squint.",
      ],
      checks: {
        terminator: { ask: "Light and form shadow are in the right place on the ball.", found: (v) => `${v}% of the ball, target 98%.`, fix: "Check the center and the rotation of the ellipse, then the fill on the lamp side." },
        cast: { ask: "The cast shadow points away from the lamp, at V 38 or less, on a light floor.", found: (v) => `V ${v} in the shadow.`, fix: "Draw the 930 × 250 px ellipse again on its layer, and fill the floor with gray 7." },
        contact: { ask: "The contact shadow shows under the ball, at V 12 or less.", found: (v) => `V ${v} at point (700, 858).`, fix: "Draw it in gray 1 after the large ellipse, on the same layer." },
        gap: { ask: "The light stays lighter than the shadow, by at least 24 points.", found: (v) => `Difference of ${v} points.`, fix: "Keep V 38 at most in the shadow and V 62 at least in the light." },
      },
    },
    "model-a-form": {
      steps: [
        "“Floor” layer: fill, gray 4. “Ball” layer: fill, gray 5 in the whole light area. Lock the transparency of the ball.",
        "Still on the ball: filled ellipse in gray 6, 155 × 575 px, center (620, 490), rotation 37. Use the fill tool on the space on the lamp side.",
        "Do the same in gray 7: 135 × 510 px, center (570, 450). Then in gray 8: 95 × 355 px, center (510, 405). The space to fill is then very thin: set the view to 200%.",
        "Duplicate the layer, then hide “Lines”. Soft 60 px brush, 30% opacity: follow each edge with the gray of one side, then with the gray of the other, about three times. For the terminator, 30 px.",
        "In the shadow, go very lightly with gray 4 along the edge opposite the lamp.",
      ],
      checks: {
        planes: { ask: "The four grays in the light are within 5 points of the table.", found: (v) => `Largest difference: ${v}.`, fix: "Read V at the four points of the lesson and redo the farthest one." },
        steps: { ask: "No step is left in the light: V changes by 7 points at most over 6 px.", found: (v) => `Largest jump: ${v}.`, fix: "Go over the step with the soft brush, using the gray from each side." },
        shadow: { ask: "The form shadow stays at V 32 or less.", found: (v) => `Lightest: V ${v}.`, fix: "Go over the reflected light with gray 3: it is too strong." },
        outline: { ask: "The edge of the ball stands out from the background, except at the ends of the terminator.", found: (v) => `${v}% of the edge.`, fix: "Check that the floor is gray 4, then the gray of the ball where the edge gets lost." },
      },
    },
    "vary-edges": {
      steps: [
        "“Cast shadow” layer: fill, tolerance 5, gray 3, in the large ellipse and outside the black part.",
        "“Ball” layer: soft 60 px brush, 100% opacity, gray 3. Cover the reflected light, where the ball meets the cast shadow.",
        "“Cast shadow” layer: soft eraser, 30% opacity. 200 px at the far end of the shadow, in 5 to 8 passes, centered on the edge. Then 40 px along the two long sides.",
        "“Ball” layer: unlock the transparency. Soft 20 px eraser on the right edge, one or two passes. Lock it again.",
        "Set the view to 25%: the ball should read at first glance.",
      ],
      checks: {
        lost: { ask: "Edge C is lost: 5 points of difference at most between the ball and its cast shadow.", found: (v) => `Difference of ${v}.`, fix: "Go over both sides with gray 3 again." },
        contact: { ask: "The contact shadow is intact, at V 12 or less.", found: (v) => `V ${v} at point (700, 858).`, fix: "Draw it again in gray 1: 210 × 90 px, center (700, 820), on the “Cast shadow” layer." },
        fade: { ask: "The far end of the shadow goes from gray 3 to gray 4 over at least 40 px.", found: (v) => `${v} px.`, fix: "Draw the 930 × 250 px ellipse again in gray 3, then the contact shadow, and erase in 5 to 8 passes." },
        lit: { ask: "The lit outline is sharp: 5 px at most.", found: (v) => (v >= 50 ? "No edge found." : `${v} px.`), fix: "Undo the eraser strokes made on the lamp side." },
        turn: { ask: "The passage from light to shadow is blended.", found: (v) => `Largest jump over 6 px: ${v}, target 10 at most.`, fix: "Blend the terminator with a soft 30 px brush." },
      },
    },
  },
};

export const studioText: Record<Lang, StudioText> = { fr, en };
