// Contenu des pages de détail, une entrée par projet (clé = id du projet dans projets.mjs).
// Tous les champs sont facultatifs : une section vide n'apparaît pas sur la page.
//
//   contexte    un ou deux paragraphes : la situation et l'enjeu
//   donnees     d'où viennent les données et ce qu'elles contiennent
//   source      [nom du jeu de données, lien] : affiché sous les données
//   etapes      la démarche, dans l'ordre
//   resultats   [valeur, ce qu'elle mesure] : uniquement des chiffres réels
//   limites     ce que le projet ne prouve pas encore, ou ses hypothèses

export const details = {
  fireprotect: {
    contexte: [
      'Une plateforme de supervision incendie et électrique pour plusieurs clients, appelée FireProtect jusqu’en décembre 2026 : détection d’un départ de feu, appareils électriques à l’arrêt et alertes techniques, à partir de capteurs LoRaWAN.',
      'Quand un incendie est confirmé, la plateforme fait sonner les sirènes de la zone et prévient les équipes par e-mail et WhatsApp, sans intervention humaine.',
      'La plateforme est hébergée en local, sur un serveur maîtrisé : les données des clients ne passent par aucun service tiers, et chaque client ne voit que les siennes.',
    ],
    donnees: 'Les trames radio des capteurs : fumée, déclencheur manuel, courant électrique, niveau de batterie et qualité du signal.',
    etapes: [
      'Réseau LoRaWAN avec ChirpStack et transmission des trames par MQTT.',
      'Ingestion et détection dans Django : pré-alarme au premier capteur, alarme quand plusieurs capteurs de la zone la confirment.',
      'Alertes par e-mail et WhatsApp selon la gravité et le site, avec relance, escalade et prise en charge.',
      'Suivi électrique par pinces de courant : appareils en marche ou arrêtés, alerte à l’arrêt.',
      'Journal immuable de toutes les actions et rapport PDF en fin d’alarme.',
      'PostgreSQL et TimescaleDB, chaque client isolé par Row-Level Security au niveau de la base.',
      'Interfaces Next.js à trois niveaux : plateforme, client et site.',
      'Serveur de production sécurisé, conteneurs Docker, HTTPS par Traefik, CI/CD GitHub Actions.',
      'Supervision de l’infrastructure avec Prometheus et Grafana.',
    ],
    resultats: [
      ['3', 'niveaux d’interface : plateforme, client, site'],
      ['RLS', 'isolation des clients dans la base, pas seulement dans le code'],
      ['Local', 'hébergement sur un serveur maîtrisé, HTTPS par Traefik'],
    ],
  },

  celsius: {
    contexte: [
      'La surveillance de la chaîne du froid (réfrigérateurs, congélateurs, chambres froides) par capteurs LoRaWAN, en santé et en restauration, pour des clients qui ont chacun plusieurs sites, par exemple un groupe hospitalier.',
      'Tous les clients partagent une instance et une base, et leurs données restent séparées.',
      'La plateforme est déployée en local : les relevés restent sur un serveur maîtrisé, et les alertes remplacent les contrôles faits à la main.',
    ],
    donnees: 'Les relevés des capteurs (température, ouverture de porte, courant électrique), rangés par client, site, bâtiment et équipement.',
    etapes: [
      'Réception des relevés par un webhook ChirpStack, stockage en séries temporelles dans TimescaleDB.',
      'Détection des incidents : température hors plage, capteur muet, batterie faible, porte restée ouverte, appareil arrêté.',
      'Alertes par e-mail et WhatsApp selon le planning du client, avec relance puis escalade à la direction.',
      'Conformité : mesures impossibles à modifier, journal d’audit chaîné par SHA-256, rapports PDF et export CSV.',
      'Assistant d’aide par LLM : plusieurs fournisseurs au choix, coût suivi à la question et jeu d’évaluation.',
      'Isolation des clients par Row-Level Security, tests du serveur et de bout en bout.',
      'Déploiement en conteneurs Docker, CI et déploiement automatisés avec GitHub Actions.',
    ],
    resultats: [
      ['5', 'niveaux d’organisation : client, site, bâtiment, équipement, capteur'],
      ['3', 'types de capteurs : température, porte, courant'],
      ['Local', 'déploiement en local, clients isolés dans une même base'],
    ],
  },

  reco: {
    contexte: [
      'Le bloc « Vous aimerez aussi » : pendant qu’un visiteur navigue, quels dix produits lui montrer pour qu’il trouve, et mette au panier, un produit qu’il n’aurait pas trouvé seul ?',
    ],
    source: ['RetailRocket e-commerce dataset, Kaggle', 'https://www.kaggle.com/datasets/retailrocket/ecommerce-dataset'],
    donnees: 'Le jeu de données e-commerce RetailRocket : consultations, mises au panier et achats. 71 % des visiteurs n’ont qu’un seul événement, d’où une recommandation par session plutôt que par profil.',
    etapes: [
      'Qualité des données et nettoyage, dont le retrait de 129 comptes à très fort volume.',
      'Protocole temporel : historique, validation sur 14 jours, puis test sur les 14 derniers jours, lu une seule fois.',
      'Références : popularité globale, populaires de la catégorie, factorisation ALS.',
      'Cinquante candidats par co-visitation et par catégorie, reclassés par un ranker LightGBM LambdaRank à 21 variables.',
      'Simulation de l’impact sur les achats.',
      'API FastAPI, tableau de bord Streamlit, Docker, CI/CD et réentraînement CML.',
    ],
    resultats: [
      ['30,6 %', 'hit@10 sur le test, contre 26,3 % pour la co-visitation'],
      ['+4,3 pts', 'face à la co-visitation, IC 95 % de 4,0 à 4,6'],
      ['+0,84 %', 'd’achats simulés face à la règle de catégorie'],
      ['50 ms', 'de latence médiane par requête'],
    ],
    limites: [
      'Le gain réel dépend de l’incrémentalité, que seul un A/B test mesurera, au niveau du bloc.',
      'La factorisation ALS fait quatre fois moins bien qu’une règle métier : trop peu d’historique par visiteur.',
      'Le bon produit n’est parmi les 50 candidats que dans 41 % des cas : c’est le premier levier d’amélioration.',
    ],
  },

  pricing: {
    contexte: [
      'Optimiser un prix suppose de connaître l’élasticité-prix de la demande. Sur des données de ventes, elle est biaisée : un vendeur monte son prix quand il attend une forte demande, et solde quand elle faiblit.',
    ],
    source: ['Brazilian E-Commerce Public Dataset by Olist, Kaggle', 'https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce'],
    donnees: 'Les ventes de la marketplace brésilienne Olist, regroupées en panel produit par mois. 1 % seulement de la variance du prix vient d’un même produit dont le prix change.',
    etapes: [
      'Exploration : ces données permettent-elles de faire du pricing ?',
      'Construction du panel, au grain produit par mois.',
      'Six estimateurs de l’élasticité, validés sur données simulées.',
      'Modèle de demande LightGBM contraint à décroître avec le prix, suivi dans MLflow.',
      'Optimisation par la règle de Lerner, avec un garde-fou de ±25 % sur le prix.',
      'API FastAPI de 10 routes, tableau de bord en 4 onglets, 72 tests et CI/CD.',
    ],
    resultats: [
      ['−0,75', 'élasticité retenue, effets fixes produit par mois'],
      ['−0,73', 'confirmée par DoubleML après absorption des effets fixes'],
      ['−1,81', 'pour les 600 meilleures ventes, nettement plus élastiques'],
      ['1 %', 'de la variance du prix vient de vraies décisions de prix'],
    ],
    limites: [
      '85 % des produits butent sur le garde-fou de ±25 % : leur optimum sort des prix jamais observés.',
      'Aucun coût réel n’est publié par Olist : le gain affiché est auto-évalué. D’où un plan de test A/B séquencé plutôt qu’une hausse générale.',
      'L’élasticité mesurée est de court terme : elle ne capte ni la réponse des concurrents, ni un repositionnement durable.',
    ],
  },

  uplift: {
    contexte: [
      'Mesurer l’effet causal d’une campagne e-mail, puis décider qui doit la recevoir. La question n’est pas « qui va visiter le site ? », mais « pour qui l’e-mail change-t-il quelque chose ? ».',
    ],
    source: ['MineThatData E-Mail Analytics Challenge, Kevin Hillstrom', 'http://www.minethatdata.com/'],
    donnees: 'Un essai randomisé de 64 000 clients, le jeu MineThatData de Kevin Hillstrom (2008).',
    etapes: [
      'Nettoyage et contrôle de la randomisation.',
      'Politiques de référence, estimateur IPW et courbes de Qini.',
      'T-learner, X-learner et gradient boosting, réglés par validation croisée.',
      'Évaluation unique sur le test, avec un critère choisi à l’avance.',
      'Simulation de l’impact économique et analyse de sensibilité.',
      'API FastAPI, application Streamlit, 28 tests.',
    ],
    resultats: [
      ['+7,7 pts', 'de visites avec l’e-mail homme, pour une base de 10,6 %'],
      ['+0,55 pt', 'de visites à 10 % du budget, IC 95 % de +0,23 à +0,86'],
      ['×2', 'environ, de visites par e-mail envoyé'],
      ['+12,2 pts', 'pour les clients des deux collections'],
    ],
    limites: [
      'Si l’envoi est gratuit, aucune règle de ciblage ne bat l’envoi à tous.',
      'Cibler n’est rentable que si le coût d’un e-mail rapporté à la valeur d’une visite se situe entre 0,075 et 0,12 environ.',
      'Une seule campagne, en 2008 : l’effet d’un e-mail aujourd’hui peut être plus faible.',
    ],
  },

  churn: {
    contexte: [
      'Une banque perd des clients sans les voir partir. L’objectif métier : réduire le départ des clients à risque de 25 %, en les repérant assez tôt pour agir avant la résiliation.',
      'Les deux erreurs n’ont pas le même prix : manquer un départ coûte bien plus cher qu’une relance inutile. Le seuil de décision en tient compte.',
    ],
    donnees: 'Des données de clients bancaires : score de crédit, pays, âge, ancienneté, solde, nombre de produits, statut de membre actif.',
    etapes: [
      'Exploration et nettoyage des données.',
      'Pipeline scikit-learn et Random Forest, réglage des hyperparamètres avec Optuna.',
      'Seuil de décision fixé à 0,371 en minimisant le coût des erreurs : 50 € pour une relance inutile, 360 € pour un départ manqué.',
      'Lecture des causes de départ avec SHAP, et rapport décisionnel pour la direction.',
      'API FastAPI validée par Pydantic et tableau de bord Streamlit, avec import CSV par lot.',
      'Docker Compose, 9 tests Pytest, CI/CD GitHub Actions, images publiées sur Docker Hub et rapport CML.',
    ],
    resultats: [
      ['82,3 %', 'des départs détectés, au seuil de 0,371'],
      ['0,860', 'de ROC-AUC'],
      ['+82 900 €', 'd’impact net estimé sur le jeu d’évaluation'],
      ['9', 'tests unitaires et d’intégration'],
    ],
    limites: [
      'L’impact financier dépend des coûts unitaires retenus (50 € et 360 €), qui restent à valider avec le métier.',
      'Atteindre −25 % de départs supposerait de retenir environ 35 % des clients détectés, une hypothèse à valider sur le terrain.',
    ],
  },

  fraude: {
    contexte: [
      'Une fraude manquée coûte de l’argent, une fausse alerte bloque un client honnête. Avec 0,17 % de fraudes, un modèle qui répondrait toujours « rien à signaler » aurait raison presque à chaque fois, sans servir à rien.',
      'Le projet compare donc les modèles sur l’average precision, puis règle le seuil pour équilibrer fraudes détectées et fausses alertes.',
    ],
    donnees: '284 807 transactions par carte bancaire sur environ 48 heures, dont 492 fraudes. Les variables sont anonymisées, sauf le montant et l’heure.',
    etapes: [
      'Retrait de 1 081 doublons exacts, découpage entraînement, validation et test, données versionnées avec DVC.',
      'Seize combinaisons : quatre modèles et quatre façons de traiter le déséquilibre, suivies dans MLflow.',
      'Isolation Forest comme référence non supervisée.',
      'Seuil calibré à 0,252 sur la validation, puis analyse de sensibilité aux coûts.',
      'Validation temporelle : entraîner sur le passé, évaluer sur trois périodes futures.',
      'API FastAPI, interface Streamlit pour les analystes, Docker Compose et tests automatisés.',
    ],
    resultats: [
      ['83,1 %', 'des fraudes détectées en validation, 59 sur 71'],
      ['2', 'fausses alertes sur 42 488 transactions honnêtes'],
      ['73 %', 'des fraudes détectées sur les périodes futures, 224 sur 305'],
      ['0,851', 'd’average precision, contre 0,143 pour Isolation Forest'],
    ],
    limites: [
      'Le modèle et le seuil ont été choisis sur la validation : ces scores peuvent être optimistes, et le modèle n’a pas encore été évalué sur un jeu de test indépendant.',
      'L’historique couvre environ 48 heures : la tenue dans le temps n’est pas démontrée.',
      'Les coûts d’une fraude manquée et d’une fausse alerte sont simulés. Le modèle reste un prototype, pas un outil prêt pour la production.',
    ],
  },

  marge: {
    contexte: [
      'La marge d’un distributeur perd un tiers en deux ans, alors que son taux reste stable à 56 % : l’entreprise ne vend pas à perte, elle vend moins, et moins cher.',
      'L’analyse descend jusqu’à la cause visible : les clients américains passent de 3,45 à 2,58 commandes par an, alors que les autres clients commandent plus souvent qu’avant.',
    ],
    source: ['Contoso Data Generator V2, SQLBI', 'https://github.com/sql-bi/Contoso-Data-Generator-V2-Data'],
    donnees: 'Contoso, un jeu d’exemple fictif publié par Microsoft : 980 666 commandes et 2,3 millions de lignes de vente, de mai 2016 à décembre 2025.',
    etapes: [
      'Chargement de 8 fichiers CSV dans PostgreSQL, puis 12 contrôles qualité.',
      'Schéma en étoile : une table de faits et 4 dimensions, égales à la source au centime près.',
      'Analyse SQL : effet prix et effet quantité séparés, produit par produit.',
      'Tableau de bord Power BI en 3 pages : vue d’ensemble, produits, clients et marchés.',
      'Chargement mensuel en une commande, avec 5 tests : un seul échec annule tout et affiche une alerte.',
      'Cinq pannes provoquées pour vérifier que les contrôles les détectent.',
    ],
    resultats: [
      ['76,3 %', 'de la baisse des ventes vient des clients américains'],
      ['12,0 M$', 'de marge par an, scénario de relance des clients inactifs'],
      ['−10,7 %', 'de prix à produits identiques, contre −19,0 % en apparence'],
      ['5 sur 5', 'pannes provoquées détectées, données intactes'],
    ],
    limites: [
      'Les données sont fictives : le projet montre une méthode, pas un gain réel.',
      'Les gains sont des scénarios : ils ne s’additionnent pas et ne déduisent pas le coût des actions.',
      'Les données montrent ce qui a baissé, pas pourquoi : il manque les stocks, les prix des concurrents et les dépenses marketing.',
      'Le chargement se lance à la main, sur un seul ordinateur.',
    ],
  },

  model2prod: {
    contexte: [
      'Un jeu pour apprendre Terraform en déployant des solutions d’IA. Le joueur rejoint une startup fictive et résout des tickets dans un éditeur et un terminal simulés.',
      'Rien n’est créé chez un fournisseur cloud : aucun compte à ouvrir, aucune facture possible, et le droit de se tromper.',
    ],
    etapes: [
      'Moteur Terraform en JavaScript : analyse du HCL, graphe de dépendances, différence entre configuration et état.',
      'Commandes init, validate, plan, apply, destroy et state, avec des sorties et des erreurs proches de l’outil réel.',
      'Ressources simulées pour AWS, Google Cloud et Azure : SageMaker, Bedrock, Vertex AI, Cloud Run, Azure OpenAI.',
      'Vingt missions guidées, puis un examen sans aide à la fin de chaque chapitre.',
      'API Node.js et Fastify, PostgreSQL, et partie jouable hors ligne.',
      'Tests automatisés du moteur, des missions, de la base et de l’API.',
    ],
    resultats: [
      ['20', 'missions guidées, en 5 chapitres'],
      ['5', 'certifications passées sans aide'],
      ['3', 'clouds : AWS, Google Cloud et Azure'],
    ],
    limites: [
      'C’est une simulation : elle reproduit les comportements utiles pour apprendre, pas la totalité de Terraform ni des trois clouds.',
      'Les certificats sont ceux de Model2Prod, pas la certification officielle HashiCorp.',
    ],
  },

  demande: {
    contexte: [
      'Mal anticiper la demande coûte deux fois : une rupture fait perdre une vente, un surstock immobilise du capital. Et les deux erreurs n’ont pas le même coût.',
      'Le projet produit une prévision journalière par catégorie et par région, puis une règle de commande qui arbitre entre ces deux coûts : une décision répétitive, prise chaque jour, devient automatique.',
      'Le gain est mesuré face à la règle en place, sur des jours jamais vus à l’entraînement.',
    ],
    donnees: 'La demande quotidienne par magasin, catégorie et région, avec le prix, les promotions, la météo, la saisonnalité et les périodes d’épidémie.',
    etapes: [
      'Nettoyage, exploration et analyse des creux de demande.',
      'Variables de décalage (1, 7 et 14 jours), moyennes mobiles et écart de prix.',
      'Référence naïve, puis XGBoost réglé avec Optuna.',
      'Validation walk-forward sur 4 périodes de 90 jours.',
      'Règle de commande : la prévision multipliée par le coefficient qui minimise le coût, avec 15 € par unité manquante et 2 € par unité en trop.',
      'API FastAPI avec un simulateur de coûts, tableau de bord Streamlit, Docker, CI et rapport CML.',
    ],
    resultats: [
      ['−14,6 %', 'de coût total simulé : 4,17 M€ contre 4,89 M€'],
      ['11,9 %', 'de taux de rupture, contre 25,9 % avec la règle actuelle'],
      ['−19 %', 'd’erreur face à la demande de la veille (MAE 26,3 contre 32,3)'],
    ],
    limites: [
      'Les montants dépendent des deux coûts unitaires (15 € et 2 €), qui restent à valider : le simulateur recalcule tout pour d’autres valeurs.',
      'Le modèle utilise la demande de la veille : sa précision pour une commande passée 3 jours à l’avance reste à mesurer.',
    ],
  },

  rag: {
    contexte: [
      'Un assistant en ligne qui répond à toute heure à partir d’une base de documents : ici mon CV et des documents sur mon parcours, interrogés par des recruteurs.',
      'C’est le schéma d’une base de connaissance interne : collecter les documents, les indexer, retrouver les bons passages, puis répondre en citant ce qui a été trouvé.',
    ],
    donnees: 'Mon CV et des documents collectés par scraping.',
    etapes: [
      'Collecte des documents et recherche des passages pertinents (RAG).',
      'Génération des réponses avec Amazon Nova 2 Lite via Amazon Bedrock, et avec l’API OpenAI.',
      'Mémoire des conversations conservée sur S3.',
      'Image Docker sur ECR, exécution sur AWS Lambda, interface statique sur S3.',
      'Accès gérés avec IAM, alertes de facturation pour maîtriser les coûts.',
      'Portage sur GCP (Cloud Run) et sur Azure (Container Apps).',
    ],
    resultats: [
      ['3', 'clouds : AWS, GCP et Azure'],
      ['24 h/24', 'en ligne, sans intervention'],
    ],
    limites: [
      'Le modèle de génération est appelé sur le cloud : pour des documents internes confidentiels, la même chaîne se monte en local, avec un modèle ouvert et des embeddings calculés sur place, comme dans SemanticSearchAPI.',
    ],
  },

  polymind: {
    contexte: [
      'Polymind réunit quatre outils d’IA appliquée derrière une seule interface Streamlit : la voix, les documents et la finance.',
      'Chaque appel aux LLM est tracé dans LangSmith : latence, jetons, enchaînement des étapes. C’est ce suivi qui permet de mesurer le coût et la vitesse d’un usage de l’IA, puis de le comparer.',
    ],
    donnees: 'Les fichiers audio et PDF fournis par l’utilisateur, et dix ans de cours de quatre actions cotées, récupérés avec yfinance.',
    etapes: [
      'Transcription d’un fichier audio avec Whisper.',
      'Synthèse vocale en français avec MMS-TTS (VITS), via Hugging Face.',
      'Questions sur un PDF : découpage, embeddings MiniLM, recherche dans ChromaDB, réponse de Gemini 2.5 Flash.',
      'Chatbot boursier : prévision sur six mois par Chronos sans entraînement, ou par un LSTM entraîné sur dix ans, commentée par Gemini.',
      'Estimation du prix d’un logement avec un réseau de neurones Keras.',
      'Image Docker avec healthcheck, prête pour Cloud Run, Container Apps ou Streamlit Community Cloud.',
    ],
    resultats: [
      ['4', 'outils dans une même application : audio, voix, PDF, bourse'],
      ['6 mois', 'de prévision de cours, commentée par Gemini'],
      ['10 ans', 'd’historique pour entraîner les LSTM'],
    ],
    limites: [
      'Projet pédagogique : les prévisions de cours ne sont pas un conseil en investissement.',
      'Whisper, Chronos et TensorFlow tiennent en mémoire : il faut au moins 4 Go de RAM pour l’héberger.',
    ],
  },

  semantic: {
    contexte: [
      'Un projet de master : une API de recherche sémantique qui indexe des documents PDF et répond selon le sens de la question, plutôt que sur des mots-clés.',
      'Tout tourne sur la machine : le modèle d’embeddings MiniLM, la base PostgreSQL et l’API. Aucun document n’est envoyé à un service tiers, ce qui en fait une base possible pour un RAG hébergé en local.',
    ],
    donnees: 'Les documents PDF téléversés par l’utilisateur.',
    etapes: [
      'Téléversement d’un PDF par l’API et extraction de son texte avec PyMuPDF.',
      'Découpage du texte en segments, pour gagner en précision.',
      'Calcul d’un embedding par segment avec Sentence-Transformers (MiniLM).',
      'Stockage dans PostgreSQL avec pgvector, et un index ivfflat pour accélérer la recherche.',
      'Recherche par similarité cosinus, documents similaires et historique des recherches.',
      'API Django REST Framework documentée avec Swagger.',
    ],
    resultats: [
      ['4', 'routes : téléversement, recherche, documents similaires, historique'],
      ['ivfflat', 'index vectoriel pgvector pour accélérer la recherche'],
      ['0', 'appel à un service externe : modèle et base en local'],
    ],
    limites: [
      'Les PDF scannés ne sont pas encore lus : il faudrait un OCR.',
      'Seul le format PDF est pris en charge pour l’instant.',
    ],
  },

};
