# Portfolio : mode d'emploi

Fichiers à ajouter toi-même :
- images/hero.png (ta photo, et idéalement images/hero.webp)
- assets/cv.pdf (ton CV)
- Images de projets : renseigne `img` dans js/data.js (format .webp conseillé)

Tout le contenu se modifie dans js/data.js (textes FR/EN, projets, liens, LinkedIn).
Formulaire : crée un formulaire sur formspree.io et colle l'URL dans `formEndpoint`.
Les icônes sont intégrées (css/icons.css) et les couleurs du thème sont dans css/style.css :
le dossier css/skins et Font Awesome ne sont plus nécessaires.

Assistant IA (chatbot + copilote)
- Fichiers : js/assistant.js, css/assistant.css, server/assistant-worker.js
- La clé API (Groq) ne doit JAMAIS être écrite dans le site : elle serait publique.
  Déploie server/assistant-worker.js sur Cloudflare Workers, ajoute GROQ_API_KEY en "Secret"
  et ALLOWED_ORIGIN (l'adresse de ton site), puis colle l'URL du Worker dans js/data.js > assistant.endpoint.
- Modèle utilisé par le proxy : openai/gpt-oss-120b (modifiable dans le Worker).
- L'assistant s'appuie sur js/data.js : mets-le à jour et l'assistant suit.

## Assistant IA : clé API directement dans `js/data.js`

`assistant.apiKey` contient la clé Groq : le navigateur appelle `api.groq.com` sans serveur intermédiaire.
Attention : sur un dépôt public, tout visiteur peut lire cette clé. Pour la protéger, laisse `apiKey` vide et utilise `server/assistant-worker.js` (voir `assistant.endpoint`).
