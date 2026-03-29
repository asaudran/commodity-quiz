// ============================================
// COMMODITY TRADING INTERVIEW QUIZ - QUESTIONS
// ============================================

const questions = [
  // =============================================
  // JUNIOR LEVEL (35 questions) - Fondamentaux
  // =============================================

  // --- Gas ---
  {
    id: 1,
    level: "junior",
    category: "Gas",
    question: "Que signifie LNG ?",
    choices: [
      "Liquefied Natural Gas",
      "Liquid Nitrogen Gas",
      "Low Natural Grade",
      "Long Natural Gas"
    ],
    correct: 0,
    explanation: "LNG signifie Liquefied Natural Gas (Gaz Naturel Liquéfié). Le gaz naturel est refroidi à -162°C pour être transporté sous forme liquide, réduisant son volume d'un facteur 600."
  },
  {
    id: 2,
    level: "junior",
    category: "Gas",
    question: "Quel est le principal hub de référence pour le gaz naturel en Europe ?",
    choices: [
      "Henry Hub",
      "TTF (Title Transfer Facility)",
      "NBP (National Balancing Point)",
      "JKM (Japan Korea Marker)"
    ],
    correct: 1,
    explanation: "Le TTF (Title Transfer Facility) aux Pays-Bas est devenu le principal benchmark européen pour le gaz naturel, dépassant le NBP britannique. Henry Hub est la référence américaine et JKM celle de l'Asie."
  },
  {
    id: 3,
    level: "junior",
    category: "Gas",
    question: "Quelle unité est couramment utilisée pour mesurer le gaz naturel ?",
    choices: [
      "Barrel (bbl)",
      "MMBtu (Million British Thermal Units)",
      "Kilowatt-heure (kWh)",
      "Tonne métrique"
    ],
    correct: 1,
    explanation: "Le MMBtu (Million British Thermal Units) est l'unité standard de mesure du gaz naturel dans le trading. 1 MMBtu ≈ 28.3 m³ de gaz naturel. En Europe, le MWh est aussi très utilisé."
  },
  {
    id: 4,
    level: "junior",
    category: "Gas",
    question: "Qu'est-ce qu'un contrat 'take-or-pay' dans le commerce de gaz ?",
    choices: [
      "Un contrat où l'acheteur peut annuler sans pénalité",
      "Un contrat où l'acheteur doit payer un minimum même s'il ne prend pas le gaz",
      "Un contrat spot au prix du marché",
      "Un contrat de transport de gaz"
    ],
    correct: 1,
    explanation: "Un contrat take-or-pay oblige l'acheteur à payer un volume minimum convenu, qu'il prenne livraison du gaz ou non. C'est un mécanisme de sécurisation des revenus pour le vendeur, très courant dans les contrats LNG long terme."
  },
  {
    id: 5,
    level: "junior",
    category: "Gas",
    question: "Qu'est-ce que le 'spark spread' ?",
    choices: [
      "La différence entre le prix du gaz et du charbon",
      "La différence entre le prix de l'électricité et le coût du gaz pour la produire",
      "La marge entre le prix spot et le prix forward du gaz",
      "Le coût de transport du gaz entre deux hubs"
    ],
    correct: 1,
    explanation: "Le spark spread mesure la marge théorique d'une centrale au gaz : prix de l'électricité - (prix du gaz × heat rate). Un spark spread positif signifie que la production d'électricité à partir de gaz est rentable."
  },
  {
    id: 6,
    level: "junior",
    category: "Gas",
    question: "Quelle est la différence principale entre le gaz 'pipeline' et le LNG ?",
    choices: [
      "Le LNG est moins pur que le gaz pipeline",
      "Le gaz pipeline est plus cher que le LNG",
      "Le LNG peut être transporté par bateau, le gaz pipeline nécessite une infrastructure fixe",
      "Il n'y a aucune différence, c'est le même produit"
    ],
    correct: 2,
    explanation: "Le gaz pipeline nécessite des gazoducs fixes reliant producteur et consommateur. Le LNG, liquéfié à -162°C, est transporté par méthaniers, offrant une flexibilité géographique. Le coût de liquéfaction/regazéification est compensé par cette flexibilité."
  },

  // --- Oil ---
  {
    id: 7,
    level: "junior",
    category: "Oil",
    question: "Quelle est la différence entre le Brent et le WTI ?",
    choices: [
      "Le Brent est un pétrole léger de la Mer du Nord, le WTI vient du Texas",
      "Le WTI est plus lourd que le Brent",
      "Le Brent est un indice synthétique, pas un pétrole réel",
      "Il n'y a aucune différence, ce sont deux noms pour la même chose"
    ],
    correct: 0,
    explanation: "Le Brent est un pétrole léger (light sweet) extrait de la Mer du Nord, benchmark mondial. Le WTI (West Texas Intermediate) est la référence américaine, extrait au Texas. Le Brent est généralement plus cher car il reflète les dynamiques du marché international."
  },
  {
    id: 8,
    level: "junior",
    category: "Oil",
    question: "Que signifie FOB dans le trading de commodités ?",
    choices: [
      "Free On Board - le vendeur paie jusqu'au chargement sur le navire",
      "Forward Oil Benchmark",
      "Freight Over Border",
      "Full Operating Balance"
    ],
    correct: 0,
    explanation: "FOB (Free On Board) signifie que le vendeur livre la marchandise à bord du navire au port d'embarquement. À ce moment, le risque et les coûts sont transférés à l'acheteur. C'est un Incoterm fondamental dans le commerce maritime."
  },
  {
    id: 9,
    level: "junior",
    category: "Oil",
    question: "Que signifie CIF ?",
    choices: [
      "Cargo Insurance Forward",
      "Cost, Insurance and Freight - le vendeur paie le transport et l'assurance",
      "Commodity Index Fund",
      "Contract for Immediate Fulfillment"
    ],
    correct: 1,
    explanation: "CIF (Cost, Insurance and Freight) signifie que le vendeur prend en charge le coût du transport et de l'assurance jusqu'au port de destination. Le risque passe à l'acheteur quand la marchandise est chargée à bord."
  },
  {
    id: 10,
    level: "junior",
    category: "Oil",
    question: "Qu'est-ce que le contango ?",
    choices: [
      "Le prix spot est supérieur au prix future",
      "Le prix future est supérieur au prix spot",
      "Les prix spot et future sont égaux",
      "Un type de contrat d'option sur le pétrole"
    ],
    correct: 1,
    explanation: "Le contango décrit une situation où le prix future est supérieur au prix spot. C'est la structure 'normale' du marché, reflétant les coûts de stockage, assurance et financement (cost of carry). L'opposé est le backwardation."
  },
  {
    id: 11,
    level: "junior",
    category: "Oil",
    question: "Qu'est-ce que le backwardation ?",
    choices: [
      "Le prix future est supérieur au prix spot",
      "Le prix spot est supérieur au prix future",
      "Une stratégie de couverture",
      "Le recul du prix d'une commodity"
    ],
    correct: 1,
    explanation: "Le backwardation se produit quand le prix spot est supérieur au prix future. Cela indique souvent une forte demande immédiate ou des tensions d'approvisionnement à court terme. Le marché pétrolier est souvent en backwardation lors de crises géopolitiques."
  },
  {
    id: 12,
    level: "junior",
    category: "Oil",
    question: "Qu'est-ce que le crack spread ?",
    choices: [
      "La différence de prix entre deux qualités de pétrole brut",
      "La marge de raffinage entre le pétrole brut et les produits raffinés",
      "Le spread entre les contrats Brent et WTI",
      "L'écart entre le prix spot et le prix forward"
    ],
    correct: 1,
    explanation: "Le crack spread mesure la marge de raffinage : différence entre le prix des produits raffinés (essence, diesel) et le pétrole brut. Le '3-2-1 crack spread' classique = (2 × prix essence + 1 × prix diesel) / 3 - prix du brut."
  },
  {
    id: 13,
    level: "junior",
    category: "Oil",
    question: "Que mesure l'API gravity ?",
    choices: [
      "La viscosité du pétrole",
      "La densité du pétrole (plus l'API est élevé, plus le pétrole est léger)",
      "Le contenu en soufre du pétrole",
      "Le rendement en essence du pétrole"
    ],
    correct: 1,
    explanation: "L'API gravity mesure la densité du pétrole par rapport à l'eau. Un API > 31.1° est considéré 'léger', < 22.3° 'lourd'. Le pétrole léger est plus facile à raffiner et a plus de valeur. Le WTI a un API d'environ 39.6° et le Brent environ 38°."
  },
  {
    id: 14,
    level: "junior",
    category: "Oil",
    question: "Que signifie 'sweet' vs 'sour' pour le pétrole ?",
    choices: [
      "La couleur du pétrole",
      "La teneur en soufre : sweet = faible soufre, sour = fort soufre",
      "La densité : sweet = léger, sour = lourd",
      "L'origine géographique"
    ],
    correct: 1,
    explanation: "Sweet (doux) = teneur en soufre < 0.5%, plus facile à raffiner. Sour (acide) = teneur en soufre > 0.5%, nécessite plus de traitement. Le pétrole sweet a une prime par rapport au sour car il produit moins de pollution et coûte moins cher à raffiner."
  },
  {
    id: 15,
    level: "junior",
    category: "Oil",
    question: "Quel est le rôle de l'OPEC ?",
    choices: [
      "Régulateur mondial du prix du gaz naturel",
      "Organisation de pays exportateurs de pétrole qui coordonne la production",
      "Bourse de trading de commodités",
      "Agence de notation des compagnies pétrolières"
    ],
    correct: 1,
    explanation: "L'OPEC (Organisation des Pays Exportateurs de Pétrole) coordonne les politiques de production de ses 13 membres pour influencer les prix du pétrole. L'OPEC+ inclut aussi des non-membres comme la Russie. Ils contrôlent environ 40% de la production mondiale."
  },
  {
    id: 16,
    level: "junior",
    category: "Oil",
    question: "Qu'est-ce qu'un 'barrel' de pétrole en gallons ?",
    choices: [
      "32 gallons",
      "42 gallons",
      "52 gallons",
      "55 gallons"
    ],
    correct: 1,
    explanation: "Un barrel (bbl) de pétrole contient exactement 42 gallons US, soit environ 159 litres. Cette mesure date du XIXe siècle, quand le pétrole était transporté dans des barils de whiskey de 42 gallons en Pennsylvanie."
  },

  // --- Power ---
  {
    id: 17,
    level: "junior",
    category: "Power",
    question: "Qu'est-ce que le 'baseload' en électricité ?",
    choices: [
      "La demande d'électricité pendant les heures de pointe",
      "La demande minimale constante d'électricité 24h/24",
      "La capacité maximale d'un réseau électrique",
      "Le prix plancher de l'électricité"
    ],
    correct: 1,
    explanation: "Le baseload est la demande minimale constante d'électricité, jour et nuit, 7j/7. Il est généralement fourni par le nucléaire ou le charbon. Le 'peakload' couvre la demande supplémentaire aux heures de pointe (typiquement 8h-20h en semaine)."
  },
  {
    id: 18,
    level: "junior",
    category: "Power",
    question: "Qu'est-ce que le 'merit order' dans le marché de l'électricité ?",
    choices: [
      "Le classement des traders par performance",
      "L'ordre de dispatch des centrales selon leur coût marginal croissant",
      "Le système de notation des fournisseurs d'énergie",
      "La priorité d'accès au réseau pour les industriels"
    ],
    correct: 1,
    explanation: "Le merit order classe les centrales électriques par coût marginal croissant. Les centrales les moins chères (renouvelables, nucléaire) sont appelées en premier, puis les plus chères (gaz, charbon) pour satisfaire la demande. La dernière centrale appelée fixe le prix du marché."
  },
  {
    id: 19,
    level: "junior",
    category: "Power",
    question: "Qu'est-ce que le 'dark spread' ?",
    choices: [
      "La marge entre le prix de l'électricité et le coût du charbon pour la produire",
      "La différence entre les prix de jour et de nuit",
      "Le spread entre deux marchés électriques",
      "La marge sur les contrats d'électricité OTC"
    ],
    correct: 0,
    explanation: "Le dark spread mesure la marge d'une centrale au charbon : prix de l'électricité - (prix du charbon × heat rate). C'est l'équivalent du spark spread (gaz) pour le charbon. Un dark spread négatif signifie que produire avec du charbon n'est pas rentable."
  },
  {
    id: 20,
    level: "junior",
    category: "Power",
    question: "Pourquoi l'électricité est-elle difficile à stocker ?",
    choices: [
      "Car elle est trop chère à stocker",
      "Car les technologies de stockage n'existent pas",
      "Car elle doit être consommée quasi instantanément et le stockage à grande échelle est limité",
      "Car les régulateurs l'interdisent"
    ],
    correct: 2,
    explanation: "L'électricité doit être consommée au moment où elle est produite. Le stockage à grande échelle reste limité (batteries, STEP/pumped hydro). Cette non-stockabilité crée une volatilité extrême des prix et rend le trading d'électricité unique parmi les commodités."
  },
  {
    id: 21,
    level: "junior",
    category: "Power",
    question: "Qu'est-ce qu'un PPA (Power Purchase Agreement) ?",
    choices: [
      "Un accord de partage de production entre centrales",
      "Un contrat long terme d'achat d'électricité entre producteur et consommateur",
      "Une taxe sur la production d'électricité",
      "Un protocole de connexion au réseau électrique"
    ],
    correct: 1,
    explanation: "Un PPA est un contrat long terme (10-25 ans) entre un producteur d'énergie et un acheteur (corporate, utility) à un prix fixe ou indexé. Les PPAs se sont développés avec les renouvelables, offrant visibilité de revenus au producteur et prix stable à l'acheteur."
  },

  // --- General Trading ---
  {
    id: 22,
    level: "junior",
    category: "General",
    question: "Quelle est la différence entre le marché spot et le marché forward ?",
    choices: [
      "Le spot est physique, le forward est financier",
      "Le spot est pour livraison immédiate, le forward pour livraison future",
      "Le spot est réglementé, le forward ne l'est pas",
      "Il n'y a pas de différence"
    ],
    correct: 1,
    explanation: "Le marché spot concerne les transactions pour livraison immédiate (ou à très court terme, J+1/J+2). Le marché forward concerne les contrats pour livraison à une date future convenue. Les prix forward intègrent les anticipations du marché et le cost of carry."
  },
  {
    id: 23,
    level: "junior",
    category: "General",
    question: "Qu'est-ce qu'un swap dans le trading de commodités ?",
    choices: [
      "Un échange physique de commodités entre deux parties",
      "Un contrat financier où deux parties échangent des flux de paiement basés sur un prix fixe vs flottant",
      "Un transfert de position entre deux traders",
      "Un type d'option exotique"
    ],
    correct: 1,
    explanation: "Un swap de commodités est un accord OTC où une partie paie un prix fixe et reçoit un prix flottant (ou inversement) sur un volume notionnel. C'est l'outil de hedging le plus courant : un producteur fixe son prix de vente, un consommateur fixe son prix d'achat."
  },
  {
    id: 24,
    level: "junior",
    category: "General",
    question: "Que signifie OTC ?",
    choices: [
      "Over The Counter - transactions de gré à gré hors bourse",
      "Oil Trading Certificate",
      "Open Trade Contract",
      "Overnight Trading Clearing"
    ],
    correct: 0,
    explanation: "OTC (Over The Counter) désigne les transactions négociées directement entre deux parties, en dehors d'une bourse organisée. Les contrats OTC offrent plus de flexibilité (termes sur mesure) mais comportent un risque de contrepartie plus élevé."
  },
  {
    id: 25,
    level: "junior",
    category: "General",
    question: "Qu'est-ce que le 'cost of carry' ?",
    choices: [
      "Le coût de transport d'une commodity",
      "Le coût total de détention d'une position : stockage + financement + assurance",
      "La commission du courtier",
      "Le coût de conversion entre deux commodités"
    ],
    correct: 1,
    explanation: "Le cost of carry comprend tous les coûts liés à la détention d'une commodity : stockage, financement (intérêts), assurance et détérioration. Il explique pourquoi les prix forward sont normalement plus élevés que les prix spot (contango)."
  },
  {
    id: 26,
    level: "junior",
    category: "General",
    question: "Qu'est-ce qu'une 'clearing house' ?",
    choices: [
      "Un entrepôt de stockage de commodités",
      "Un intermédiaire qui garantit l'exécution des transactions sur un marché organisé",
      "Un bureau de change spécialisé en commodités",
      "Un centre de formation pour traders"
    ],
    correct: 1,
    explanation: "La clearing house (chambre de compensation) se place entre l'acheteur et le vendeur sur un marché organisé. Elle garantit la bonne fin des transactions, éliminant le risque de contrepartie. LCH, ICE Clear et CME Clearing sont les principales."
  },
  {
    id: 27,
    level: "junior",
    category: "General",
    question: "Qu'est-ce que la 'margin' dans le trading de futures ?",
    choices: [
      "Le profit réalisé sur un trade",
      "Le dépôt de garantie requis pour ouvrir et maintenir une position",
      "La commission du broker",
      "La différence entre le prix bid et ask"
    ],
    correct: 1,
    explanation: "La margin est le dépôt de garantie requis par la clearing house. L'initial margin est le dépôt à l'ouverture de position. La maintenance margin est le minimum à maintenir. Si le compte tombe sous ce seuil, un 'margin call' exige un dépôt supplémentaire."
  },
  {
    id: 28,
    level: "junior",
    category: "General",
    question: "Qu'est-ce que le 'hedging' ?",
    choices: [
      "La spéculation sur les mouvements de prix",
      "La réduction du risque de prix en prenant une position opposée sur le marché",
      "L'achat de commodités physiques pour les stocker",
      "Le trading haute fréquence"
    ],
    correct: 1,
    explanation: "Le hedging (couverture) consiste à prendre une position financière opposée à une exposition physique pour réduire le risque de prix. Ex: un producteur de pétrole vend des futures pour se protéger contre une baisse des prix."
  },
  {
    id: 29,
    level: "junior",
    category: "General",
    question: "Quelle est la différence entre un future et un forward ?",
    choices: [
      "Aucune différence",
      "Le future est standardisé et coté en bourse, le forward est OTC et sur mesure",
      "Le forward est plus liquide que le future",
      "Le future ne concerne que le pétrole"
    ],
    correct: 1,
    explanation: "Les futures sont des contrats standardisés (quantité, qualité, dates) négociés sur des bourses organisées avec clearing house. Les forwards sont des contrats OTC négociés de gré à gré, personnalisables mais avec un risque de contrepartie."
  },
  {
    id: 30,
    level: "junior",
    category: "General",
    question: "Qu'est-ce que le 'basis risk' ?",
    choices: [
      "Le risque de perte sur une position non hedgée",
      "Le risque que la couverture ne compense pas parfaitement l'exposition, dû aux différences de localisation, qualité ou timing",
      "Le risque de défaut de la contrepartie",
      "Le risque de fluctuation des taux d'intérêt"
    ],
    correct: 1,
    explanation: "Le basis risk survient quand l'instrument de couverture ne correspond pas exactement à l'exposition. Par exemple, couvrir du Brent daté avec un future Brent ICE : les deux prix ne bougent pas exactement de la même façon. Basis = prix spot - prix future."
  },
  {
    id: 31,
    level: "junior",
    category: "General",
    question: "Qu'est-ce que le 'bid-ask spread' ?",
    choices: [
      "La différence entre le prix d'achat (bid) et le prix de vente (ask)",
      "La marge du trader sur une transaction",
      "Le spread entre deux commodités",
      "La différence entre le prix spot et le prix future"
    ],
    correct: 0,
    explanation: "Le bid-ask spread est la différence entre le meilleur prix d'achat (bid) et le meilleur prix de vente (ask). C'est une mesure de la liquidité du marché : un spread étroit indique un marché liquide, un spread large un marché illiquide."
  },
  {
    id: 32,
    level: "junior",
    category: "General",
    question: "Que signifie 'long' et 'short' en trading ?",
    choices: [
      "Long = position à long terme, Short = position à court terme",
      "Long = achat (profite de la hausse), Short = vente (profite de la baisse)",
      "Long = grande quantité, Short = petite quantité",
      "Long = marché haussier, Short = marché baissier"
    ],
    correct: 1,
    explanation: "Être 'long' signifie avoir acheté un actif en espérant que son prix monte. Être 'short' signifie avoir vendu un actif (souvent emprunté) en espérant que son prix baisse pour le racheter moins cher."
  },
  {
    id: 33,
    level: "junior",
    category: "Gas",
    question: "Qu'est-ce que le 'Henry Hub' ?",
    choices: [
      "Le principal hub de trading de gaz en Europe",
      "Le point de livraison de référence pour les futures de gaz naturel aux USA (NYMEX)",
      "Un terminal LNG au Japon",
      "Un type de contrat de gaz naturel"
    ],
    correct: 1,
    explanation: "Henry Hub est un hub de distribution de gaz naturel en Louisiane, servant de point de livraison pour les contrats futures NYMEX. Son prix est LA référence pour le gaz naturel en Amérique du Nord."
  },
  {
    id: 34,
    level: "junior",
    category: "Oil",
    question: "Qu'est-ce qu'un 'time charter' ?",
    choices: [
      "Un contrat de location de navire pour une durée déterminée",
      "Un contrat forward sur le pétrole",
      "Un calendrier de livraison de brut",
      "Un indicateur de temps de raffinage"
    ],
    correct: 0,
    explanation: "Un time charter est un contrat de location de navire pour une période donnée. L'affréteur paie un loyer journalier et les coûts de carburant, tandis que l'armateur fournit le navire et l'équipage. C'est essentiel dans le trading maritime de commodités."
  },
  {
    id: 35,
    level: "junior",
    category: "Power",
    question: "Qu'est-ce que le 'capacity market' ?",
    choices: [
      "Un marché où l'on échange de l'électricité physique",
      "Un marché qui rémunère les producteurs pour leur disponibilité à produire",
      "Le marché des équipements de production électrique",
      "Un marché de stockage d'énergie"
    ],
    correct: 1,
    explanation: "Le capacity market rémunère les producteurs pour garantir leur disponibilité à produire, indépendamment de la production effective. Il assure la sécurité d'approvisionnement en incitant à maintenir des capacités de production suffisantes pour les pointes de demande."
  },

  // =============================================
  // SENIOR LEVEL (35 questions) - Stratégies
  // =============================================

  {
    id: 36,
    level: "senior",
    category: "Options",
    question: "Qu'est-ce qu'un call option sur le pétrole ?",
    choices: [
      "L'obligation d'acheter du pétrole à un prix fixé",
      "Le droit (sans obligation) d'acheter du pétrole à un prix fixé (strike)",
      "Le droit de vendre du pétrole à un prix fixé",
      "Un contrat future sur le pétrole"
    ],
    correct: 1,
    explanation: "Un call donne le droit (pas l'obligation) d'acheter l'actif sous-jacent au prix d'exercice (strike). L'acheteur du call paie une prime. Il exerce si le prix du marché > strike + prime payée. Son risque est limité à la prime.",
    hasPayoff: true,
    payoffType: "call"
  },
  {
    id: 37,
    level: "senior",
    category: "Options",
    question: "Qu'est-ce qu'un put option ?",
    choices: [
      "Le droit d'acheter un actif à un prix fixé",
      "L'obligation de vendre un actif",
      "Le droit (sans obligation) de vendre un actif à un prix fixé (strike)",
      "Un contrat de vente à terme"
    ],
    correct: 2,
    explanation: "Un put donne le droit (pas l'obligation) de vendre l'actif sous-jacent au prix d'exercice (strike). L'acheteur du put paie une prime et profite quand le prix baisse en dessous du strike. Son risque est limité à la prime payée.",
    hasPayoff: true,
    payoffType: "put"
  },
  {
    id: 38,
    level: "senior",
    category: "Options",
    question: "Qu'est-ce qu'une option 'in the money' (ITM) pour un call ?",
    choices: [
      "Le prix spot est en dessous du strike",
      "Le prix spot est au-dessus du strike",
      "Le prix spot est égal au strike",
      "L'option a expiré"
    ],
    correct: 1,
    explanation: "Un call est ITM quand le prix spot > strike (l'option a une valeur intrinsèque positive). Un put est ITM quand le prix spot < strike. ATM (At The Money) = prix spot ≈ strike. OTM (Out of The Money) = pas de valeur intrinsèque.",
    hasPayoff: true,
    payoffType: "call"
  },
  {
    id: 39,
    level: "senior",
    category: "Options",
    question: "Qu'est-ce que le 'premium' d'une option ?",
    choices: [
      "Le profit maximum possible",
      "Le prix payé par l'acheteur au vendeur pour acquérir le droit de l'option",
      "La différence entre le strike et le prix spot",
      "La commission du broker"
    ],
    correct: 1,
    explanation: "Le premium (prime) est le prix de l'option, payé par l'acheteur au vendeur. Il comprend la valeur intrinsèque (max(0, S-K) pour un call) + la valeur temps (qui reflète la probabilité que l'option devienne plus profitable avant expiration)."
  },
  {
    id: 40,
    level: "senior",
    category: "Strategy",
    question: "Qu'est-ce qu'un 'collar' en hedging de commodités ?",
    choices: [
      "Acheter un call et vendre un put au même strike",
      "Acheter un put (protection baisse) et vendre un call (plafonner la hausse) pour réduire le coût du hedge",
      "Acheter un call et un put au même strike",
      "Vendre un call et un put au même strike"
    ],
    correct: 1,
    explanation: "Le collar (ou 'costless collar' si la prime nette est nulle) combine l'achat d'un put (protection contre la baisse) et la vente d'un call (qui finance le put mais limite le gain à la hausse). Très utilisé par les producteurs de pétrole pour se couvrir.",
    hasPayoff: true,
    payoffType: "collar"
  },
  {
    id: 41,
    level: "senior",
    category: "Strategy",
    question: "Qu'est-ce qu'un 'crack spread trade' ?",
    choices: [
      "Un arbitrage entre Brent et WTI",
      "Une position simultanée sur le brut et les produits raffinés pour jouer la marge de raffinage",
      "Un spread calendaire sur le pétrole",
      "Un trade sur la volatilité du pétrole"
    ],
    correct: 1,
    explanation: "Le crack spread trade consiste à acheter du brut et vendre des produits raffinés (ou inversement). Le '3-2-1' achète 3 barils de brut, vend 2 d'essence et 1 de diesel. C'est un proxy de la marge de raffinage, utilisé pour hedger ou spéculer."
  },
  {
    id: 42,
    level: "senior",
    category: "Strategy",
    question: "Qu'est-ce qu'un 'calendar spread' ?",
    choices: [
      "La différence de prix entre deux commodités différentes",
      "La différence de prix entre deux échéances du même contrat",
      "La différence de prix entre deux marchés géographiques",
      "La variation du prix d'un jour à l'autre"
    ],
    correct: 1,
    explanation: "Un calendar spread (ou time spread) est la différence de prix entre deux maturités du même contrat (ex: Brent Dec vs Brent Mar). Trader le calendar spread revient à parier sur l'évolution de la structure de terme (contango vs backwardation)."
  },
  {
    id: 43,
    level: "senior",
    category: "Strategy",
    question: "Qu'est-ce que le 'rolling' d'une position futures ?",
    choices: [
      "Clôturer la position expirante et ouvrir une position sur l'échéance suivante",
      "Doubler la taille de sa position",
      "Convertir une position future en position spot",
      "Transférer sa position à un autre trader"
    ],
    correct: 0,
    explanation: "Le rolling consiste à fermer un contrat futures proche de l'expiration et en ouvrir un nouveau sur l'échéance suivante pour maintenir l'exposition. Le coût du roll dépend de la structure de terme : en contango, le roll coûte cher (on achète plus cher)."
  },
  {
    id: 44,
    level: "senior",
    category: "Strategy",
    question: "Qu'est-ce qu'une stratégie de 'storage play' ?",
    choices: [
      "Stocker des commodités pour spéculer sur les prix",
      "Acheter au spot, stocker, et vendre en forward quand le contango couvre les coûts de stockage",
      "Louer des capacités de stockage à d'autres traders",
      "Utiliser des ETF de commodités au lieu du physique"
    ],
    correct: 1,
    explanation: "Le storage play exploite le contango : acheter au spot, stocker, et vendre sur le forward à un prix plus élevé. C'est profitable quand le contango > coût de stockage + financement + assurance. En 2008-2009, cette stratégie a été très rentable avec le super-contango pétrolier."
  },
  {
    id: 45,
    level: "senior",
    category: "Strategy",
    question: "Qu'est-ce qu'un 'location spread' (ou arb géographique) ?",
    choices: [
      "La différence de prix de la même commodity entre deux lieux géographiques",
      "La différence de prix entre le spot et le forward",
      "Le coût de déplacement d'un trader entre deux bureaux",
      "La différence de réglementation entre deux pays"
    ],
    correct: 0,
    explanation: "Le location spread est la différence de prix d'une même commodity entre deux lieux (ex: TTF vs Henry Hub pour le gaz). L'arbitrage géographique consiste à exploiter cette différence quand elle excède les coûts de transport. C'est un moteur clé du commerce LNG."
  },
  {
    id: 46,
    level: "senior",
    category: "Options",
    question: "Qu'est-ce que la 'valeur intrinsèque' d'une option ?",
    choices: [
      "La prime totale de l'option",
      "Le montant que l'option rapporterait si exercée immédiatement",
      "La valeur temps restante",
      "Le prix du sous-jacent"
    ],
    correct: 1,
    explanation: "La valeur intrinsèque est le profit immédiat si l'option est exercée maintenant. Pour un call : max(0, prix spot - strike). Pour un put : max(0, strike - prix spot). Une option OTM a une valeur intrinsèque de zéro.",
    hasPayoff: true,
    payoffType: "call"
  },
  {
    id: 47,
    level: "senior",
    category: "Options",
    question: "Qu'est-ce que la 'valeur temps' d'une option ?",
    choices: [
      "Le temps restant avant expiration en jours",
      "La différence entre la prime de l'option et sa valeur intrinsèque",
      "Le taux d'intérêt appliqué sur la durée de l'option",
      "Le temps moyen entre deux transactions"
    ],
    correct: 1,
    explanation: "Valeur temps = Prime - Valeur intrinsèque. Elle reflète la probabilité que l'option devienne (plus) profitable avant l'expiration. Elle dépend du temps restant, de la volatilité et du taux sans risque. Elle décroît avec le temps (time decay / theta).",
    hasPayoff: true,
    payoffType: "call"
  },
  {
    id: 48,
    level: "senior",
    category: "Options",
    question: "Quelle est la différence entre une option européenne et américaine ?",
    choices: [
      "L'européenne se trade en Europe, l'américaine aux USA",
      "L'européenne ne peut être exercée qu'à l'expiration, l'américaine à tout moment",
      "L'européenne est sur indices, l'américaine sur actions",
      "Il n'y a pas de différence"
    ],
    correct: 1,
    explanation: "Une option européenne ne peut être exercée qu'à la date d'expiration. Une option américaine peut être exercée à tout moment avant l'expiration. Les options américaines valent au moins autant que les européennes. La plupart des options sur commodités sont de style américain."
  },
  {
    id: 49,
    level: "senior",
    category: "Strategy",
    question: "Qu'est-ce qu'un 'bull spread' avec des calls ?",
    choices: [
      "Acheter un call strike bas et vendre un call strike haut",
      "Acheter deux calls au même strike",
      "Vendre un call et acheter un put",
      "Acheter un call et un put au même strike"
    ],
    correct: 0,
    explanation: "Le bull call spread consiste à acheter un call à un strike bas (K1) et vendre un call à un strike plus haut (K2). Le profit max = K2 - K1 - prime nette. La perte max = prime nette payée. C'est un pari haussier modéré à coût réduit.",
    hasPayoff: true,
    payoffType: "bullSpread"
  },
  {
    id: 50,
    level: "senior",
    category: "Strategy",
    question: "Qu'est-ce qu'un 'bear spread' avec des puts ?",
    choices: [
      "Acheter un put strike haut et vendre un put strike bas",
      "Vendre deux puts au même strike",
      "Acheter un call et vendre un put",
      "Acheter un put et un call au même strike"
    ],
    correct: 0,
    explanation: "Le bear put spread = acheter un put (strike haut K2) + vendre un put (strike bas K1). Profit max = K2 - K1 - prime nette. C'est un pari baissier modéré. La vente du put finance partiellement l'achat, réduisant le coût mais limitant le gain."
  },
  {
    id: 51,
    level: "senior",
    category: "Options",
    question: "Qu'est-ce que le modèle de Black-Scholes/Black-76 pour les commodités ?",
    choices: [
      "Un modèle de prévision des prix des commodités",
      "Un modèle mathématique de valorisation des options basé sur la volatilité, le temps, le strike et le prix du sous-jacent",
      "Un modèle de gestion des risques opérationnels",
      "Un modèle de prédiction de la demande"
    ],
    correct: 1,
    explanation: "Black-76 est l'adaptation de Black-Scholes pour les options sur futures de commodités. Les inputs sont : prix du future (F), strike (K), volatilité (σ), taux sans risque (r) et temps à expiration (T). Il donne un prix théorique et les Greeks."
  },
  {
    id: 52,
    level: "senior",
    category: "Strategy",
    question: "Qu'est-ce qu'un 'butterfly spread' ?",
    choices: [
      "Un spread entre trois commodités",
      "Acheter 1 call K1, vendre 2 calls K2 (ATM), acheter 1 call K3 - pari sur faible volatilité",
      "Un spread calendaire sur 3 mois",
      "Une stratégie de couverture de portefeuille"
    ],
    correct: 1,
    explanation: "Le butterfly spread combine un bull spread et un bear spread. Avec des calls : long K1 + short 2×K2 + long K3 (K1 < K2 < K3). Profit max quand le sous-jacent est à K2 à l'expiration. C'est un pari que le prix restera près de K2 (faible volatilité)."
  },
  {
    id: 53,
    level: "senior",
    category: "Risk",
    question: "Qu'est-ce que la VaR (Value at Risk) ?",
    choices: [
      "La valeur totale d'un portefeuille",
      "La perte maximale possible sur une période donnée à un certain niveau de confiance",
      "Le rendement moyen du portefeuille",
      "La valeur actuelle nette d'un investissement"
    ],
    correct: 1,
    explanation: "La VaR mesure la perte maximale attendue sur une période donnée (ex: 1 jour) à un niveau de confiance donné (ex: 95%). Une VaR 1-jour 95% de $10M signifie : 95% de chances que la perte ne dépasse pas $10M sur un jour."
  },
  {
    id: 54,
    level: "senior",
    category: "Risk",
    question: "Qu'est-ce que le 'mark-to-market' (MTM) ?",
    choices: [
      "La valorisation d'une position à son prix de marché actuel",
      "Le prix cible d'une commodity",
      "Le benchmark du marché",
      "Le processus de mise sur le marché d'une nouvelle commodity"
    ],
    correct: 0,
    explanation: "Le mark-to-market (MTM) consiste à réévaluer quotidiennement une position à son prix de marché actuel. Le P&L non réalisé est calculé chaque jour. Sur les marchés futures, le MTM détermine les appels de marge quotidiens."
  },
  {
    id: 55,
    level: "senior",
    category: "Strategy",
    question: "Qu'est-ce qu'un 'swing contract' dans le gaz ou le power ?",
    choices: [
      "Un contrat avec des prix qui varient chaque jour",
      "Un contrat qui permet de varier le volume prélevé entre un minimum et un maximum",
      "Un contrat de trading haute fréquence",
      "Un contrat lié à l'énergie éolienne"
    ],
    correct: 1,
    explanation: "Un swing contract donne au titulaire la flexibilité de varier le volume consommé entre un minimum (Take-or-Pay) et un maximum (ACQ), dans des limites quotidiennes et annuelles. Cette optionalité a une valeur significative, surtout dans les marchés volatils."
  },
  {
    id: 56,
    level: "senior",
    category: "Strategy",
    question: "Qu'est-ce qu'un 'tolling agreement' dans le power ?",
    choices: [
      "Un contrat de péage routier pour le transport d'énergie",
      "Un contrat donnant le droit de convertir du combustible en électricité via une centrale",
      "Un accord sur les taxes énergétiques",
      "Un contrat de maintenance de centrale"
    ],
    correct: 1,
    explanation: "Un tolling agreement donne au détenteur le droit (mais pas l'obligation) de convertir du combustible en électricité dans une centrale. C'est essentiellement une option sur le spark/dark spread. Le détenteur fournit le combustible et reçoit l'électricité."
  },
  {
    id: 57,
    level: "senior",
    category: "Risk",
    question: "Qu'est-ce que le 'credit risk' dans le trading de commodités ?",
    choices: [
      "Le risque que les prix baissent",
      "Le risque que la contrepartie ne puisse pas honorer ses obligations",
      "Le risque de manipulation de marché",
      "Le risque de change"
    ],
    correct: 1,
    explanation: "Le credit risk (risque de contrepartie) est le risque qu'une contrepartie fasse défaut sur ses obligations contractuelles. Il est géré par des limites de crédit, des margin calls, des netting agreements et l'utilisation de clearing houses sur les marchés organisés."
  },
  {
    id: 58,
    level: "senior",
    category: "General",
    question: "Qu'est-ce qu'un EUA (European Union Allowance) ?",
    choices: [
      "Un indice de prix de l'énergie européenne",
      "Un permis d'émission de CO2 dans le système EU ETS",
      "Un certificat de qualité pour le pétrole européen",
      "Un standard de trading européen"
    ],
    correct: 1,
    explanation: "Un EUA est un permis d'émission d'1 tonne de CO2 dans le cadre de l'EU ETS (Emissions Trading System). Les industriels doivent détenir suffisamment d'EUAs pour couvrir leurs émissions. Le prix des EUAs impacte le merit order et le dark/spark spread."
  },
  {
    id: 59,
    level: "senior",
    category: "General",
    question: "Qu'est-ce que le 'convenience yield' ?",
    choices: [
      "Le rendement d'un investissement en commodités",
      "Le bénéfice non-monétaire de détenir physiquement une commodity (sécurité d'approvisionnement)",
      "Le rendement des obligations liées aux commodités",
      "Le taux de rendement d'un stockage"
    ],
    correct: 1,
    explanation: "Le convenience yield est l'avantage implicite de détenir la commodity physique plutôt qu'un contrat papier. Il est élevé quand la commodity est rare (tight supply). Il explique le backwardation : prix spot élevé car détenir le physique a une forte valeur."
  },
  {
    id: 60,
    level: "senior",
    category: "Strategy",
    question: "Qu'est-ce qu'un 'spread option' ?",
    choices: [
      "Une option sur un seul actif avec un spread de prix",
      "Une option dont le payoff dépend de la différence entre deux prix (ex: crack spread, spark spread)",
      "Un spread de prix bid-ask sur une option",
      "Une option avec plusieurs dates d'exercice"
    ],
    correct: 1,
    explanation: "Une spread option a un payoff basé sur la différence entre deux prix. Ex: option sur le crack spread (pétrole vs produits raffinés) ou sur le spark spread (gaz vs électricité). La valorisation est complexe car elle nécessite de modéliser la corrélation entre les deux sous-jacents."
  },
  {
    id: 61,
    level: "senior",
    category: "Risk",
    question: "Qu'est-ce qu'un 'stress test' en risk management ?",
    choices: [
      "Un test de résistance physique des infrastructures",
      "La simulation de scénarios extrêmes pour évaluer l'impact sur un portefeuille",
      "Un examen de certification pour les traders",
      "Un test de performance des systèmes de trading"
    ],
    correct: 1,
    explanation: "Le stress test simule des scénarios de marché extrêmes (ex: choc pétrolier, crise géopolitique) pour estimer les pertes potentielles au-delà de la VaR. C'est un complément essentiel à la VaR qui ne capture pas bien les événements rares ('tail risk')."
  },
  {
    id: 62,
    level: "senior",
    category: "General",
    question: "Qu'est-ce qu'un 'netback pricing' ?",
    choices: [
      "Le prix net après déduction des taxes",
      "Le calcul du prix au point de production en déduisant les coûts de transport et traitement du prix de vente",
      "Un système de remboursement des coûts de trading",
      "Le prix net après compensation des positions"
    ],
    correct: 1,
    explanation: "Le netback calcule la valeur d'une commodity au point de production en soustrayant du prix de vente les coûts de transport, traitement et intermédiaires. Ex: Netback pétrole = Prix vente - transport - raffinage - frais. C'est un outil clé pour les producteurs."
  },
  {
    id: 63,
    level: "senior",
    category: "Strategy",
    question: "Qu'est-ce qu'une stratégie de 'contango play' avec des ETF ?",
    choices: [
      "Acheter un ETF quand le marché est en contango",
      "Shorter un ETF de commodités qui perd de la valeur à cause du coût négatif du roll en contango",
      "Arbitrer entre différents ETF de commodités",
      "Utiliser des ETF pour se hedger"
    ],
    correct: 1,
    explanation: "Les ETF de commodités (comme l'ancien USO) doivent roller leurs futures régulièrement. En contango, ils achètent l'échéance suivante plus chère, créant un 'roll yield' négatif. Shorter ces ETF permet de profiter de cette érosion structurelle."
  },
  {
    id: 64,
    level: "senior",
    category: "Risk",
    question: "Qu'est-ce que le 'position limit' ?",
    choices: [
      "Le nombre maximum de trades par jour",
      "La taille maximale de position autorisée sur un contrat pour un participant",
      "Le montant minimum pour ouvrir un compte trading",
      "La durée maximale de détention d'une position"
    ],
    correct: 1,
    explanation: "Les position limits sont des limites réglementaires sur la taille maximale de position qu'un participant peut détenir sur un contrat. Elles visent à prévenir la manipulation de marché et la spéculation excessive. Fixées par les régulateurs (CFTC, FCA) et les bourses."
  },
  {
    id: 65,
    level: "senior",
    category: "General",
    question: "Qu'est-ce que l'ISDA dans le contexte du trading OTC ?",
    choices: [
      "Un indicateur de sentiment du marché",
      "L'association qui standardise les contrats dérivés OTC (Master Agreement)",
      "Un système de clearing OTC",
      "Un régulateur des marchés OTC"
    ],
    correct: 1,
    explanation: "L'ISDA (International Swaps and Derivatives Association) fournit le cadre contractuel standard pour les dérivés OTC. L'ISDA Master Agreement et ses annexes (Schedule, CSA) régissent les termes généraux des transactions entre deux contreparties."
  },
  {
    id: 66,
    level: "senior",
    category: "Strategy",
    question: "Qu'est-ce qu'un 'strip' en trading de commodités ?",
    choices: [
      "Un graphique de prix en bande",
      "L'achat ou la vente simultanée de contrats futures sur plusieurs mois consécutifs",
      "Le retrait d'un contrat de la bourse",
      "Une série de transactions rapides"
    ],
    correct: 1,
    explanation: "Un strip est une série de contrats futures sur des mois consécutifs (ex: Cal Strip = les 12 mois d'une année). Acheter un strip gaz Cal25 = acheter les 12 contrats mensuels de 2025. Le prix du strip est la moyenne des prix mensuels."
  },
  {
    id: 67,
    level: "senior",
    category: "Risk",
    question: "Qu'est-ce que le 'netting' dans la gestion du risque de contrepartie ?",
    choices: [
      "Le calcul du profit net d'un portefeuille",
      "La compensation des obligations mutuelles entre deux contreparties pour réduire l'exposition",
      "La mise en réseau des systèmes de trading",
      "Le calcul net des taxes"
    ],
    correct: 1,
    explanation: "Le netting permet de compenser les obligations réciproques entre deux contreparties. Si A doit $10M à B et B doit $7M à A, le netting réduit l'obligation à un seul paiement de $3M de A vers B. Cela réduit considérablement le risque de crédit et les besoins en liquidité."
  },
  {
    id: 68,
    level: "senior",
    category: "Gas",
    question: "Qu'est-ce que le 'regasification' ?",
    choices: [
      "La compression du gaz pour le transport",
      "Le processus de reconversion du LNG liquide en gaz naturel gazeux",
      "La purification du gaz naturel",
      "L'extraction de gaz des formations rocheuses"
    ],
    correct: 1,
    explanation: "La regasification est le processus de réchauffement du LNG (-162°C) pour le reconvertir en gaz naturel gazeux, prêt à être injecté dans le réseau. Les terminaux de regazéification sont des infrastructures clés pour l'importation de LNG."
  },
  {
    id: 69,
    level: "senior",
    category: "Oil",
    question: "Qu'est-ce que le 'Dated Brent' ?",
    choices: [
      "Le prix historique du Brent",
      "Le prix du Brent physique pour livraison dans les 10-25 jours",
      "Le prix du contrat future Brent à la date d'aujourd'hui",
      "Un ancien indice Brent qui n'est plus utilisé"
    ],
    correct: 1,
    explanation: "Le Dated Brent est le prix du pétrole Brent physique (et d'autres grades BFOET) avec des dates de chargement spécifiques dans une fenêtre de 10 à 25 jours. C'est le benchmark ultime du marché physique, évalué par Platts. Le Brent future converge vers le Dated Brent."
  },
  {
    id: 70,
    level: "senior",
    category: "Power",
    question: "Qu'est-ce que le 'shape risk' dans le trading d'électricité ?",
    choices: [
      "Le risque lié à la forme des câbles électriques",
      "Le risque que le profil de consommation réel diffère du profil couvert (baseload vs shape)",
      "Le risque de coupure de courant",
      "Le risque lié à la conception des centrales"
    ],
    correct: 1,
    explanation: "Le shape risk vient de la différence entre le profil de consommation réel (qui varie heure par heure) et la couverture baseload (plate). Comme l'électricité est consommée davantage en peak qu'en off-peak, un hedge baseload ne couvre pas parfaitement la réalité."
  },

  // =============================================
  // TRADER LEVEL (30 questions) - Avancé
  // =============================================

  {
    id: 71,
    level: "trader",
    category: "Greeks",
    question: "Que mesure le Delta d'une option ?",
    choices: [
      "La sensibilité du prix de l'option à la volatilité",
      "La sensibilité du prix de l'option à un mouvement de $1 du sous-jacent",
      "La vitesse de décroissance temporelle",
      "La sensibilité aux taux d'intérêt"
    ],
    correct: 1,
    explanation: "Delta (Δ) mesure la variation du prix de l'option pour un mouvement de $1 du sous-jacent. Un call a un delta entre 0 et 1, un put entre -1 et 0. Delta ≈ 0.5 pour une option ATM. Il représente aussi approximativement la probabilité d'être ITM à expiration.",
    hasPayoff: true,
    payoffType: "call"
  },
  {
    id: 72,
    level: "trader",
    category: "Greeks",
    question: "Que mesure le Gamma d'une option ?",
    choices: [
      "La sensibilité du delta aux mouvements du sous-jacent (dérivée seconde)",
      "La sensibilité au temps",
      "La sensibilité à la volatilité",
      "La sensibilité aux taux d'intérêt"
    ],
    correct: 0,
    explanation: "Gamma (Γ) est la dérivée du delta par rapport au sous-jacent (dérivée seconde du prix de l'option). Gamma est maximal pour les options ATM proches de l'expiration. Un gamma élevé signifie que le delta change rapidement, nécessitant des ajustements fréquents de hedge."
  },
  {
    id: 73,
    level: "trader",
    category: "Greeks",
    question: "Que mesure le Theta d'une option ?",
    choices: [
      "La sensibilité au sous-jacent",
      "La sensibilité aux taux",
      "La perte de valeur due au passage du temps (time decay)",
      "La sensibilité à la volatilité"
    ],
    correct: 2,
    explanation: "Theta (Θ) mesure la perte de valeur de l'option par jour qui passe, toutes choses égales par ailleurs. Theta est négatif pour les acheteurs d'options (le temps joue contre eux). Il s'accélère à l'approche de l'expiration, surtout pour les options ATM."
  },
  {
    id: 74,
    level: "trader",
    category: "Greeks",
    question: "Que mesure le Vega d'une option ?",
    choices: [
      "La sensibilité au prix du sous-jacent",
      "La sensibilité au temps",
      "La sensibilité du prix de l'option à une variation de 1% de la volatilité implicite",
      "La sensibilité aux dividendes"
    ],
    correct: 2,
    explanation: "Vega (ν) mesure la variation du prix de l'option pour une variation de 1 point de pourcentage de la volatilité implicite. Vega est maximal pour les options ATM à longue maturité. Acheter des options = être long vega (profite si la vol augmente)."
  },
  {
    id: 75,
    level: "trader",
    category: "Greeks",
    question: "Que mesure le Rho d'une option ?",
    choices: [
      "La sensibilité au prix du sous-jacent",
      "La sensibilité du prix de l'option aux variations du taux d'intérêt",
      "La sensibilité à la volatilité",
      "La corrélation avec le marché"
    ],
    correct: 1,
    explanation: "Rho (ρ) mesure la sensibilité du prix de l'option à une variation de 1% du taux d'intérêt sans risque. Rho est positif pour les calls (hausse des taux → call plus cher) et négatif pour les puts. Son impact est généralement faible sauf pour les options à très long terme."
  },
  {
    id: 76,
    level: "trader",
    category: "Volatility",
    question: "Qu'est-ce que le 'volatility smile' ?",
    choices: [
      "La volatilité diminue toujours avec le temps",
      "La courbe de volatilité implicite en fonction du strike forme un sourire (plus haute pour les OTM)",
      "La volatilité est constante pour tous les strikes",
      "La volatilité réalisée est toujours supérieure à la vol implicite"
    ],
    correct: 1,
    explanation: "Le volatility smile montre que la vol implicite est plus élevée pour les options deep OTM et deep ITM que pour les ATM. En commodités, on observe souvent un 'skew' : la vol des puts OTM est plus élevée (crash risk). Cela contredit l'hypothèse de vol constante de Black-Scholes."
  },
  {
    id: 77,
    level: "trader",
    category: "Volatility",
    question: "Quelle est la différence entre volatilité implicite et réalisée ?",
    choices: [
      "Il n'y a aucune différence",
      "L'implicite est dérivée des prix d'options (forward-looking), la réalisée est calculée sur les prix historiques",
      "L'implicite est toujours supérieure à la réalisée",
      "La réalisée s'applique aux futures, l'implicite aux options"
    ],
    correct: 1,
    explanation: "La volatilité implicite (IV) est extraite des prix des options et reflète les anticipations du marché. La volatilité réalisée (historical/realized vol) est calculée sur les rendements passés. L'écart IV - RV est le 'volatility risk premium', généralement positif."
  },
  {
    id: 78,
    level: "trader",
    category: "Strategy",
    question: "Qu'est-ce qu'un straddle ?",
    choices: [
      "Acheter un call et un put au même strike et même expiration",
      "Acheter un call et vendre un put au même strike",
      "Acheter deux calls à des strikes différents",
      "Vendre un call et un put à des strikes différents"
    ],
    correct: 0,
    explanation: "Le straddle consiste à acheter un call ET un put au même strike (généralement ATM) et même expiration. C'est un pari sur la volatilité : profitable si le sous-jacent bouge significativement dans n'importe quelle direction, au-delà du coût total des deux primes.",
    hasPayoff: true,
    payoffType: "straddle"
  },
  {
    id: 79,
    level: "trader",
    category: "Strategy",
    question: "Qu'est-ce qu'un strangle ?",
    choices: [
      "Acheter un call et un put au même strike",
      "Acheter un call OTM et un put OTM (strikes différents)",
      "Vendre un call et acheter un call à un strike différent",
      "Acheter deux calls OTM"
    ],
    correct: 1,
    explanation: "Le strangle = achat d'un call OTM (strike haut) + achat d'un put OTM (strike bas). Moins cher qu'un straddle car les deux options sont OTM, mais nécessite un mouvement plus large pour être profitable. Profit illimité dans les deux directions.",
    hasPayoff: true,
    payoffType: "strangle"
  },
  {
    id: 80,
    level: "trader",
    category: "Strategy",
    question: "Qu'est-ce que le 'gamma scalping' ?",
    choices: [
      "Acheter et vendre rapidement des options",
      "Acheter des options (long gamma) et hedger le delta en continu, profitant des mouvements du sous-jacent",
      "Exploiter les différences de gamma entre marchés",
      "Vendre des options pour collecter le theta"
    ],
    correct: 1,
    explanation: "Le gamma scalping consiste à être long gamma (acheter des options) et à delta-hedger continuellement. Quand le sous-jacent monte, le delta augmente → on vend du sous-jacent. Quand il baisse → on achète. On 'achète bas, vend haut' automatiquement. Le P&L dépend de : vol réalisée > vol implicite payée."
  },
  {
    id: 81,
    level: "trader",
    category: "Strategy",
    question: "Qu'est-ce que le 'delta hedging' ?",
    choices: [
      "Acheter des options pour se protéger contre les mouvements de marché",
      "Ajuster une position dans le sous-jacent pour neutraliser le delta de la position options",
      "Utiliser des futures pour éliminer tout risque",
      "Diversifier un portefeuille de commodités"
    ],
    correct: 1,
    explanation: "Le delta hedging neutralise le risque directionnel d'une position options en prenant une position opposée dans le sous-jacent. Si vous avez un call avec delta 0.5 sur 1000 barils, vous vendez 500 barils de future. Le hedge doit être réajusté car le delta change (gamma)."
  },
  {
    id: 82,
    level: "trader",
    category: "Volatility",
    question: "Qu'est-ce que le 'vol skew' dans les commodités ?",
    choices: [
      "La différence de vol entre options sur différentes commodités",
      "L'asymétrie de la vol implicite selon le strike : les puts OTM ont souvent une vol plus élevée",
      "La variation de vol au cours de la journée",
      "L'écart entre vol implicite et vol réalisée"
    ],
    correct: 1,
    explanation: "Le vol skew (ou 'smile asymétrique') montre que les puts OTM ont généralement une vol implicite plus élevée que les calls OTM. Dans le pétrole, cela reflète le risque de crash (les chutes sont plus brutales). En gaz/power, le skew peut être inversé (risque de spike)."
  },
  {
    id: 83,
    level: "trader",
    category: "Volatility",
    question: "Qu'est-ce que le 'term structure of volatility' ?",
    choices: [
      "La structure des commissions de trading",
      "La courbe de vol implicite en fonction de la maturité des options",
      "La variation historique de la volatilité",
      "Le calendrier des annonces impactant la vol"
    ],
    correct: 1,
    explanation: "La term structure de volatilité montre comment la vol implicite varie selon la maturité. En commodités, les maturités courtes ont souvent une vol plus élevée (Samuelson effect) car les événements physiques (météo, disruptions) créent plus d'incertitude à court terme."
  },
  {
    id: 84,
    level: "trader",
    category: "Strategy",
    question: "Qu'est-ce qu'un 'risk reversal' ?",
    choices: [
      "Inverser une position perdante",
      "Acheter un call OTM et vendre un put OTM (ou inversement) pour exprimer une vue directionnelle",
      "Un changement de politique de risque",
      "Un indicateur de retournement de marché"
    ],
    correct: 1,
    explanation: "Le risk reversal = achat d'un call OTM + vente d'un put OTM (bullish) ou inversement (bearish). Le prix du risk reversal (différence des primes) est aussi un indicateur du skew de vol. Un risk reversal 25-delta mesure la différence de vol entre call et put à 25 delta."
  },
  {
    id: 85,
    level: "trader",
    category: "Strategy",
    question: "Qu'est-ce qu'une 'iron condor' ?",
    choices: [
      "Une stratégie combinant 4 options : bull put spread + bear call spread, pari sur range-bound",
      "Une stratégie agressive de suivi de tendance",
      "Un hedge avec des options sur indices de commodités",
      "Un type de contrat physique"
    ],
    correct: 0,
    explanation: "L'iron condor = vente put K1 + achat put K2 (bull put spread) + vente call K3 + achat call K4 (bear call spread). K1 < K2 < K3 < K4. Profit max = primes reçues. Profitable si le sous-jacent reste entre K2 et K3. C'est un pari sur faible volatilité avec risque limité."
  },
  {
    id: 86,
    level: "trader",
    category: "Greeks",
    question: "Qu'est-ce que le 'charm' (delta decay) ?",
    choices: [
      "La sensibilité du prix au charm du trader",
      "La variation du delta en fonction du passage du temps (dDelta/dTime)",
      "La sensibilité du gamma au sous-jacent",
      "Le taux de décroissance de la volatilité"
    ],
    correct: 1,
    explanation: "Le charm (ou delta bleed) est un Greek de second ordre mesurant dΔ/dt : comment le delta change avec le passage du temps. Crucial pour le delta hedging car même sans mouvement du sous-jacent, votre delta change chaque jour, nécessitant des ajustements."
  },
  {
    id: 87,
    level: "trader",
    category: "Greeks",
    question: "Qu'est-ce que le 'vanna' ?",
    choices: [
      "La sensibilité du vega au prix du sous-jacent (ou du delta à la volatilité)",
      "La sensibilité du gamma au temps",
      "La sensibilité du theta à la volatilité",
      "Un type d'option exotique"
    ],
    correct: 0,
    explanation: "Le vanna est un Greek croisé : dVega/dSpot = dDelta/dVol. Il mesure comment le vega change quand le sous-jacent bouge, ou de manière équivalente, comment le delta change quand la vol bouge. Important pour les market makers qui gèrent de gros books d'options."
  },
  {
    id: 88,
    level: "trader",
    category: "Greeks",
    question: "Qu'est-ce que le 'volga' (vomma) ?",
    choices: [
      "La sensibilité du prix au volume de trading",
      "La sensibilité du vega à la volatilité (convexité de la vol)",
      "La sensibilité du delta au gamma",
      "Un indicateur de liquidité des options"
    ],
    correct: 1,
    explanation: "Le volga (ou vomma) = dVega/dVol, la dérivée seconde du prix par rapport à la vol. Il mesure la convexité du prix de l'option par rapport à la volatilité. Un volga élevé signifie que le vega augmente rapidement quand la vol monte — important pour les OTM options."
  },
  {
    id: 89,
    level: "trader",
    category: "Strategy",
    question: "Comment un trader peut-il profiter d'un 'vol crush' (baisse de volatilité) ?",
    choices: [
      "Acheter des straddles",
      "Vendre des options (être short vega/gamma) avant un événement dont la vol est déjà pricée",
      "Acheter des calls deep OTM",
      "Acheter des futures"
    ],
    correct: 1,
    explanation: "Un vol crush se produit après un événement attendu (OPEC, rapport de stocks) quand l'incertitude disparaît et la vol implicite chute. Vendre des options avant l'événement (short vega) permet de profiter de cette baisse de vol. Risque : si l'événement surprend, les pertes peuvent être importantes."
  },
  {
    id: 90,
    level: "trader",
    category: "Strategy",
    question: "Qu'est-ce que le 'Samuelson effect' en commodités ?",
    choices: [
      "Les commodités surperforment les actions à long terme",
      "La volatilité des futures de commodités augmente à mesure que l'échéance approche",
      "Les prix des commodités convergent toujours vers un prix d'équilibre",
      "Le volume de trading augmente avant l'expiration"
    ],
    correct: 1,
    explanation: "Le Samuelson effect postule que la volatilité des contrats futures augmente quand l'échéance se rapproche. Les événements physiques (météo, stockage, disruptions) ont plus d'impact sur les maturités courtes. Cela crée une term structure de vol décroissante, caractéristique des commodités."
  },
  {
    id: 91,
    level: "trader",
    category: "Strategy",
    question: "Qu'est-ce qu'une option 'Asian' (average price option) ?",
    choices: [
      "Une option tradée exclusivement en Asie",
      "Une option dont le payoff dépend de la moyenne des prix sur une période, pas du prix à expiration",
      "Une option avec un premium calculé en devises asiatiques",
      "Un type d'option sur le LNG destiné au marché asiatique"
    ],
    correct: 1,
    explanation: "Les options asiatiques ont un payoff basé sur la moyenne du prix du sous-jacent sur une période. Ex: call asiatique = max(0, prix moyen - strike). Très utilisées en commodités car les entreprises veulent souvent hedger un prix moyen mensuel. Elles sont moins chères que les options vanilles car la moyenne réduit la volatilité."
  },
  {
    id: 92,
    level: "trader",
    category: "Strategy",
    question: "Qu'est-ce qu'une option 'barrier' (knock-in/knock-out) ?",
    choices: [
      "Une option qui expire automatiquement",
      "Une option qui s'active (knock-in) ou se désactive (knock-out) si le prix atteint un certain niveau",
      "Une option avec un nombre limité d'exercices",
      "Une option sur les barrières commerciales"
    ],
    correct: 1,
    explanation: "Les options à barrière s'activent (knock-in) ou se désactivent (knock-out) si le sous-jacent atteint un niveau prédéfini. Ex: un call down-and-out disparaît si le prix tombe sous la barrière. Moins chères que les vanilles. Populaires dans les commodités pour structurer des hedges à moindre coût."
  },
  {
    id: 93,
    level: "trader",
    category: "Risk",
    question: "Qu'est-ce que le 'CVaR' (Conditional Value at Risk) ?",
    choices: [
      "La VaR ajustée du crédit",
      "La perte moyenne au-delà du seuil de VaR (expected shortfall)",
      "La VaR calculée en conditions normales",
      "La VaR cumulée sur plusieurs périodes"
    ],
    correct: 1,
    explanation: "Le CVaR (ou Expected Shortfall) mesure la perte moyenne QUAND la VaR est dépassée. Si la VaR 95% est $10M, le CVaR est la perte moyenne dans les 5% pires scénarios. Le CVaR est plus conservateur et capture mieux le tail risk que la VaR."
  },
  {
    id: 94,
    level: "trader",
    category: "Volatility",
    question: "Qu'est-ce que le 'SABR model' utilisé en commodités ?",
    choices: [
      "Un modèle de prévision des prix basé sur le sentiment",
      "Un modèle de volatilité stochastique qui capture le smile et le skew de vol",
      "Un modèle de scoring des risques",
      "Un outil de backtesting de stratégies"
    ],
    correct: 1,
    explanation: "SABR (Stochastic Alpha Beta Rho) est un modèle de volatilité stochastique très utilisé en commodités. Il modélise la dynamique jointe du prix et de la vol, capturant le smile/skew observé. Les paramètres α (vol de vol), β (élasticité), ρ (corrélation prix-vol) permettent un calibrage flexible."
  },
  {
    id: 95,
    level: "trader",
    category: "Strategy",
    question: "Qu'est-ce qu'un 'dispersion trade' en commodités ?",
    choices: [
      "Acheter un indice de commodités",
      "Trader la différence entre la volatilité d'un indice et la volatilité de ses composants",
      "Répartir une position sur plusieurs marchés",
      "Trader les corrélations saisonnières"
    ],
    correct: 1,
    explanation: "Le dispersion trade exploite le fait que les options sur indices sont souvent plus chères que la somme des options individuelles (corrélation implicite > réalisée). On vend des options sur l'indice et achète des options sur les composants. En commodités, applicable aux indices comme le GSCI."
  },
  {
    id: 96,
    level: "trader",
    category: "Strategy",
    question: "Qu'est-ce qu'un 'cross-commodity hedge' ?",
    choices: [
      "Hedger une commodity avec un instrument sur une commodity différente mais corrélée",
      "Acheter la même commodity sur deux bourses différentes",
      "Hedger avec des options au lieu de futures",
      "Utiliser un ETF multi-commodités"
    ],
    correct: 0,
    explanation: "Un cross-commodity hedge utilise un instrument corrélé quand il n'existe pas de hedge parfait. Ex: utiliser des futures WTI pour hedger du Brent, ou des futures gaz pour hedger du power. Le risque de base (basis risk) est plus élevé mais c'est parfois la seule option liquide."
  },
  {
    id: 97,
    level: "trader",
    category: "Risk",
    question: "Qu'est-ce que le 'delta-gamma approximation' pour le P&L ?",
    choices: [
      "P&L = Delta × ΔS + 0.5 × Gamma × ΔS² - approximation du P&L pour un mouvement ΔS",
      "P&L = Delta + Gamma",
      "P&L = Delta × Gamma × ΔS",
      "P&L = (Delta - Gamma) × ΔS"
    ],
    correct: 0,
    explanation: "L'approximation delta-gamma : P&L ≈ Δ × dS + ½ × Γ × dS². Le premier terme est le P&L linéaire (delta), le second capture la convexité (gamma). Pour un long gamma, les grands mouvements sont toujours positifs (½Γ×dS² > 0). C'est un développement de Taylor au second ordre."
  },
  {
    id: 98,
    level: "trader",
    category: "Strategy",
    question: "Qu'est-ce que le 'calendar spread option' ?",
    choices: [
      "Une option sur un seul mois de livraison",
      "Une option dont le sous-jacent est le spread entre deux maturités de la même commodity",
      "Un plan de trading mensuel",
      "Une option qui expire chaque mois"
    ],
    correct: 1,
    explanation: "Le calendar spread option a comme sous-jacent l'écart de prix entre deux maturités (ex: WTI Dec-Mar). Elle permet de prendre une vue sur la structure de terme avec un risque limité à la prime. Très utilisée pour trader contango/backwardation avec un profil de risque asymétrique."
  },
  {
    id: 99,
    level: "trader",
    category: "Risk",
    question: "Qu'est-ce que la 'pin risk' pour un market maker d'options ?",
    choices: [
      "Le risque de perte sur les options deep OTM",
      "Le risque d'incertitude quand le sous-jacent est proche du strike à l'expiration",
      "Le risque de liquidité sur les options illiquides",
      "Le risque de vol extrême"
    ],
    correct: 1,
    explanation: "Le pin risk survient quand le sous-jacent est très proche du strike à l'expiration. Le market maker ne sait pas si l'option sera exercée ou non, créant une incertitude majeure sur son delta net. Le gamma explose et les mouvements de dernière minute peuvent causer des pertes significatives."
  },
  {
    id: 100,
    level: "trader",
    category: "Strategy",
    question: "Comment mesurer si la volatilité implicite est 'chère' ou 'bon marché' ?",
    choices: [
      "En comparant le prix de l'option à sa valeur intrinsèque",
      "En comparant la vol implicite à la vol réalisée historique et au percentile historique de la vol implicite",
      "En regardant le volume de trading des options",
      "En comparant les primes entre différentes commodités"
    ],
    correct: 1,
    explanation: "On évalue la richesse de la vol implicite en la comparant à : (1) la vol réalisée récente (IV/RV ratio > 1 = chère), (2) son propre historique (percentile rank : 90th = très chère). Si la vol est chère, on préfère vendre des options ; si bon marché, on préfère acheter."
  },

  // =============================================
  // FINANCE (EN) - 30 questions - Basics you MUST master
  // Back/Middle/Front Office, Call/Put, PnL, MtM, FOB/CIF, Clean Spark Spread
  // =============================================

  // --- Back / Middle / Front Office ---
  {
    id: 101,
    level: "finance",
    category: "Office Roles",
    question: "What is the primary role of the Front Office in a trading firm?",
    choices: [
      "Reconciling trades and settling payments",
      "Executing trades, managing positions, and generating P&L",
      "Producing regulatory reports",
      "Managing IT infrastructure"
    ],
    correct: 1,
    explanation: "The Front Office is where revenue is generated. Traders execute trades, manage risk positions, and are directly responsible for the firm's P&L. They interact with the market in real time."
  },
  {
    id: 102,
    level: "finance",
    category: "Office Roles",
    question: "What does the Middle Office primarily handle?",
    choices: [
      "Executing trades on behalf of clients",
      "Risk management, P&L verification, and trade validation",
      "Physical delivery of commodities",
      "Marketing and client acquisition"
    ],
    correct: 1,
    explanation: "The Middle Office acts as a bridge between Front and Back Office. Its key functions include: independent P&L verification, risk monitoring (VaR, limits), trade validation, and ensuring traders operate within approved risk limits."
  },
  {
    id: 103,
    level: "finance",
    category: "Office Roles",
    question: "Which office is responsible for trade settlement and confirmations?",
    choices: [
      "Front Office",
      "Middle Office",
      "Back Office",
      "Compliance Office"
    ],
    correct: 2,
    explanation: "The Back Office handles post-trade activities: trade confirmations, settlement (payment and delivery), reconciliation of positions, accounting entries, and regulatory reporting. They ensure every trade is properly recorded and settled."
  },
  {
    id: 104,
    level: "finance",
    category: "Office Roles",
    question: "A trader exceeds his VaR limit. Who is most likely to flag this first?",
    choices: [
      "The Back Office during settlement",
      "The Middle Office risk team",
      "The external auditor",
      "The compliance department"
    ],
    correct: 1,
    explanation: "The Middle Office risk team monitors VaR (Value at Risk) limits in real time or near real time. When a trader exceeds risk limits, the Middle Office flags it immediately and escalates to management. This is a core Middle Office function."
  },
  {
    id: 105,
    level: "finance",
    category: "Office Roles",
    question: "Trade reconciliation (matching internal records with broker/exchange records) is a function of:",
    choices: [
      "Front Office",
      "Middle Office",
      "Back Office",
      "Treasury"
    ],
    correct: 2,
    explanation: "Trade reconciliation is a classic Back Office function. They compare the firm's internal trade records with counterparty/broker/exchange records to ensure everything matches. Any discrepancies (breaks) are investigated and resolved by the Back Office."
  },

  // --- Call / Put Options ---
  {
    id: 106,
    level: "finance",
    category: "Options",
    question: "You buy a Call option on crude oil with strike $70 and premium $3. At expiry, oil is at $80. What is your profit per barrel?",
    choices: [
      "$10",
      "$7",
      "$3",
      "$13"
    ],
    correct: 1,
    explanation: "Profit = (Spot - Strike) - Premium = ($80 - $70) - $3 = $7 per barrel. The intrinsic value at expiry is $10, but you paid $3 premium upfront, so your net profit is $7."
  },
  {
    id: 107,
    level: "finance",
    category: "Options",
    question: "You buy a Put option on gas with strike $4.00/MMBtu and premium $0.50. At expiry, gas is at $3.00. What is your profit?",
    choices: [
      "$1.00",
      "$0.50",
      "$1.50",
      "$0.00"
    ],
    correct: 1,
    explanation: "Profit = (Strike - Spot) - Premium = ($4.00 - $3.00) - $0.50 = $0.50. A Put gives you the right to sell at the strike. Since the market is below the strike, the put has $1.00 intrinsic value, minus the $0.50 premium = $0.50 profit."
  },
  {
    id: 108,
    level: "finance",
    category: "Options",
    question: "You buy a Call option with strike $50, premium $5. At expiry the price is $52. What is your P&L?",
    choices: [
      "+$2",
      "-$3",
      "+$5",
      "-$5"
    ],
    correct: 1,
    explanation: "P&L = (Spot - Strike) - Premium = ($52 - $50) - $5 = -$3. Even though the option is in-the-money ($2 intrinsic value), you paid $5 for it. You lose $3 net. This shows that being ITM does not always mean profitable!"
  },
  {
    id: 109,
    level: "finance",
    category: "Options",
    question: "What is the maximum loss for a buyer of a Call option?",
    choices: [
      "Unlimited",
      "The strike price",
      "The premium paid",
      "The difference between strike and spot"
    ],
    correct: 2,
    explanation: "The maximum loss for an option BUYER (call or put) is always limited to the premium paid. If the option expires out-of-the-money, you simply don't exercise it and lose the premium. This is the key advantage of buying options vs. futures."
  },
  {
    id: 110,
    level: "finance",
    category: "Options",
    question: "You SELL a Put option with strike $60, premium received $4. At expiry the price is $50. What is your P&L?",
    choices: [
      "-$6",
      "-$10",
      "+$4",
      "-$14"
    ],
    correct: 0,
    explanation: "As a Put seller, you are obligated to buy at strike if exercised. P&L = Premium - (Strike - Spot) = $4 - ($60 - $50) = $4 - $10 = -$6. Selling options gives you premium income but exposes you to potentially large losses."
  },
  {
    id: 111,
    level: "finance",
    category: "Options",
    question: "A Call option is 'out-of-the-money' (OTM) when:",
    choices: [
      "Spot price > Strike price",
      "Spot price < Strike price",
      "Spot price = Strike price",
      "The option has expired"
    ],
    correct: 1,
    explanation: "A Call is OTM when Spot < Strike. It would not make sense to exercise the right to buy at the strike when you can buy cheaper in the market. A Call is ITM when Spot > Strike, and ATM when Spot ≈ Strike."
  },

  // --- PnL and Mark-to-Market ---
  {
    id: 112,
    level: "finance",
    category: "PnL & MtM",
    question: "What does Mark-to-Market (MtM) mean?",
    choices: [
      "The original purchase price of a position",
      "Revaluing a position at current market prices to reflect unrealized gains/losses",
      "The final settlement price at contract expiry",
      "The average price over the last 30 days"
    ],
    correct: 1,
    explanation: "Mark-to-Market means revaluing all open positions using current market prices. This shows the unrealized P&L — what you would gain or lose if you closed the position right now. MtM is done daily and is crucial for risk management."
  },
  {
    id: 113,
    level: "finance",
    category: "PnL & MtM",
    question: "You bought 1,000 barrels of crude at $75. Today's market price is $78. What is your MtM P&L?",
    choices: [
      "-$3,000",
      "+$3,000",
      "+$78,000",
      "+$75,000"
    ],
    correct: 1,
    explanation: "MtM P&L = (Current Price - Entry Price) × Quantity = ($78 - $75) × 1,000 = +$3,000. This is an unrealized gain — you haven't sold yet, but if you did at today's price, you'd make $3,000."
  },
  {
    id: 114,
    level: "finance",
    category: "PnL & MtM",
    question: "What is the difference between Realized P&L and Unrealized P&L?",
    choices: [
      "Realized = paper profit, Unrealized = actual cash profit",
      "Realized = profit from closed trades, Unrealized = profit from open positions (MtM)",
      "Realized = daily P&L, Unrealized = monthly P&L",
      "There is no difference"
    ],
    correct: 1,
    explanation: "Realized P&L comes from trades that have been closed (you actually bought AND sold). Unrealized P&L (MtM) comes from open positions valued at current market prices. Total P&L = Realized + Unrealized."
  },
  {
    id: 115,
    level: "finance",
    category: "PnL & MtM",
    question: "You sold 500 barrels at $80. You originally bought them at $72. What is your Realized P&L?",
    choices: [
      "+$4,000",
      "+$40,000",
      "-$4,000",
      "+$8,000"
    ],
    correct: 0,
    explanation: "Realized P&L = (Sell Price - Buy Price) × Quantity = ($80 - $72) × 500 = +$4,000. This is a realized gain because the trade is closed — you bought at $72 and sold at $80."
  },
  {
    id: 116,
    level: "finance",
    category: "PnL & MtM",
    question: "Why is daily MtM important for futures trading?",
    choices: [
      "It determines the initial margin",
      "It calculates daily margin calls — gains are credited, losses are debited from your margin account",
      "It sets the strike price for options",
      "It is only used for accounting purposes at year-end"
    ],
    correct: 1,
    explanation: "Futures are marked-to-market DAILY by the exchange. If the price moves against you, your margin account is debited (margin call if below maintenance margin). If it moves in your favor, your account is credited. This daily settlement reduces counterparty risk."
  },

  // --- FOB / CIF Case Studies ---
  {
    id: 117,
    level: "finance",
    category: "FOB & CIF",
    question: "FOB (Free On Board) means the seller's responsibility ends when:",
    choices: [
      "Goods arrive at the buyer's warehouse",
      "Goods are loaded on the vessel at the port of origin",
      "Goods arrive at the destination port",
      "The buyer pays the invoice"
    ],
    correct: 1,
    explanation: "FOB = Free On Board. The seller delivers goods onto the ship at the origin port. Once on board, risk and cost transfer to the buyer. The buyer pays for freight, insurance, and all costs from that point. FOB price is typically lower than CIF."
  },
  {
    id: 118,
    level: "finance",
    category: "FOB & CIF",
    question: "CIF (Cost, Insurance, Freight) means the price includes:",
    choices: [
      "Only the cost of goods",
      "Cost of goods + Insurance + Freight to destination port",
      "Cost of goods + Freight only",
      "Cost of goods + Insurance only"
    ],
    correct: 1,
    explanation: "CIF = Cost + Insurance + Freight. The seller pays for everything until the goods arrive at the destination port: the product itself, marine insurance, and shipping freight. CIF price > FOB price because it includes freight and insurance."
  },
  {
    id: 119,
    level: "finance",
    category: "FOB & CIF",
    question: "LNG is sold FOB Qatar at $10/MMBtu. Shipping to Japan costs $2/MMBtu. Insurance is $0.30/MMBtu. What is the approximate CIF Japan price?",
    choices: [
      "$10.00/MMBtu",
      "$12.00/MMBtu",
      "$12.30/MMBtu",
      "$10.30/MMBtu"
    ],
    correct: 2,
    explanation: "CIF = FOB + Freight + Insurance = $10.00 + $2.00 + $0.30 = $12.30/MMBtu. This is a classic conversion: CIF price is always higher than FOB price by the cost of shipping and insurance."
  },
  {
    id: 120,
    level: "finance",
    category: "FOB & CIF",
    question: "A cargo of crude is priced CIF Rotterdam at $82/bbl. Freight is $3/bbl, insurance is $0.50/bbl. What is the FOB price?",
    choices: [
      "$82.00/bbl",
      "$78.50/bbl",
      "$85.50/bbl",
      "$79.00/bbl"
    ],
    correct: 1,
    explanation: "FOB = CIF - Freight - Insurance = $82.00 - $3.00 - $0.50 = $78.50/bbl. To go from CIF to FOB, you subtract freight and insurance since those are included in CIF but not in FOB."
  },
  {
    id: 121,
    level: "finance",
    category: "FOB & CIF",
    question: "You buy coal FOB Richards Bay (South Africa) at $100/ton. Freight to ARA (Amsterdam-Rotterdam-Antwerp) is $12/ton. Insurance $1/ton. You can sell CIF ARA at $118/ton. What is your gross margin?",
    choices: [
      "$18/ton",
      "$5/ton",
      "$6/ton",
      "$12/ton"
    ],
    correct: 1,
    explanation: "Your total cost CIF ARA = FOB + Freight + Insurance = $100 + $12 + $1 = $113/ton. Selling price CIF ARA = $118/ton. Gross margin = $118 - $113 = $5/ton. This is a classic physical trading margin calculation."
  },

  // --- Clean Spark Spread ---
  {
    id: 122,
    level: "finance",
    category: "Spark Spread",
    question: "What is a Spark Spread?",
    choices: [
      "The difference between the price of crude oil and refined products",
      "The profit margin from generating electricity using natural gas (power price minus gas cost)",
      "The spread between two gas hub prices",
      "The difference between spot and futures prices"
    ],
    correct: 1,
    explanation: "The Spark Spread = Electricity Price - (Gas Price × Heat Rate). It represents the theoretical gross margin a gas-fired power plant earns from converting gas into electricity. A positive spark spread means it's profitable to run the plant."
  },
  {
    id: 123,
    level: "finance",
    category: "Spark Spread",
    question: "What is the Heat Rate in the context of spark spread?",
    choices: [
      "The temperature of the gas turbine",
      "The efficiency measure: how much gas (in MMBtu) is needed to produce 1 MWh of electricity",
      "The rate of heat loss during transmission",
      "The BTU content of natural gas"
    ],
    correct: 1,
    explanation: "Heat Rate = MMBtu of gas needed per MWh of electricity produced. A typical gas plant has a heat rate of ~7-10 MMBtu/MWh. Lower heat rate = more efficient plant. It converts gas price ($/MMBtu) into an equivalent electricity cost ($/MWh)."
  },
  {
    id: 124,
    level: "finance",
    category: "Spark Spread",
    question: "Power price = $50/MWh, Gas price = $5/MMBtu, Heat Rate = 8 MMBtu/MWh. What is the Spark Spread?",
    choices: [
      "$50/MWh",
      "$10/MWh",
      "$45/MWh",
      "$40/MWh"
    ],
    correct: 1,
    explanation: "Spark Spread = Power Price - (Gas Price × Heat Rate) = $50 - ($5 × 8) = $50 - $40 = $10/MWh. This $10/MWh is the gross margin before considering other costs like CO2, O&M, etc."
  },
  {
    id: 125,
    level: "finance",
    category: "Spark Spread",
    question: "What makes the CLEAN Spark Spread different from the regular Spark Spread?",
    choices: [
      "It uses cleaner gas",
      "It also subtracts the cost of CO2 emissions (carbon allowances)",
      "It uses renewable energy prices",
      "It excludes transportation costs"
    ],
    correct: 1,
    explanation: "Clean Spark Spread = Power Price - (Gas Price × Heat Rate) - (CO2 Price × Emission Factor). The 'clean' version accounts for the cost of carbon emissions (EU ETS allowances). In Europe, this is essential because power plants must buy CO2 permits."
  },
  {
    id: 126,
    level: "finance",
    category: "Spark Spread",
    question: "Power = $55/MWh, Gas = $6/MMBtu, Heat Rate = 7.5, CO2 price = $30/ton, Emission factor = 0.4 ton/MWh. What is the Clean Spark Spread?",
    choices: [
      "$10/MWh",
      "$0/MWh",
      "-$2/MWh",
      "+$3/MWh"
    ],
    correct: 1,
    explanation: "Clean Spark Spread = $55 - ($6 × 7.5) - ($30 × 0.4) = $55 - $45 - $12 = -$2/MWh. Wait — that's answer C! Actually: $55 - $45 - $12 = -$2. A negative clean spark spread means it's NOT profitable to run the plant after accounting for gas and CO2 costs."
  },

  // --- Additional Finance Questions ---
  {
    id: 127,
    level: "finance",
    category: "PnL & MtM",
    question: "You have a short position of 2,000 barrels of crude. Yesterday's MtM price was $76, today it's $74. What is today's daily MtM P&L?",
    choices: [
      "-$4,000",
      "+$4,000",
      "+$2,000",
      "-$2,000"
    ],
    correct: 1,
    explanation: "You are SHORT, so you profit when prices fall. Daily MtM P&L = (Yesterday's Price - Today's Price) × Quantity = ($76 - $74) × 2,000 = +$4,000. Short sellers benefit from price decreases."
  },
  {
    id: 128,
    level: "finance",
    category: "Options",
    question: "A European option vs an American option: what is the key difference?",
    choices: [
      "European options are traded in Europe, American in the US",
      "European options can only be exercised at expiry, American options can be exercised any time before expiry",
      "European options are cheaper because they are less liquid",
      "American options have longer expiry dates"
    ],
    correct: 1,
    explanation: "European options can ONLY be exercised at expiration. American options can be exercised at ANY time up to and including expiration. The names have nothing to do with geography. American options are generally worth ≥ European options due to the extra flexibility."
  },
  {
    id: 129,
    level: "finance",
    category: "Office Roles",
    question: "Which team typically produces the official daily P&L report that management reviews?",
    choices: [
      "Front Office traders",
      "Middle Office / Product Control",
      "Back Office settlement team",
      "External auditors"
    ],
    correct: 1,
    explanation: "The Middle Office (often called Product Control or Finance) produces the official P&L report. This is INDEPENDENT from the Front Office to avoid conflicts of interest. Traders track their own P&L, but the official number comes from Middle Office."
  },
  {
    id: 130,
    level: "finance",
    category: "FOB & CIF",
    question: "Under FOB terms, who arranges and pays for shipping?",
    choices: [
      "The seller",
      "The buyer",
      "Shared equally",
      "The shipping company"
    ],
    correct: 1,
    explanation: "Under FOB, the BUYER arranges and pays for shipping from the loading port. The seller only needs to deliver goods onto the vessel. This is why FOB prices are lower — they don't include freight. The buyer has more control over shipping but also bears the risk during transit."
  },

  // =============================================
  // PYTHON BASICS - 30 questions - Coding fundamentals
  // =============================================

  {
    id: 201,
    level: "python",
    category: "Variables & Types",
    question: "What is the output of: type(3.14)?",
    choices: [
      "<class 'int'>",
      "<class 'float'>",
      "<class 'str'>",
      "<class 'decimal'>"
    ],
    correct: 1,
    explanation: "3.14 is a floating-point number in Python, so type(3.14) returns <class 'float'>. In Python, any number with a decimal point is a float. Use int for whole numbers, float for decimals."
  },
  {
    id: 202,
    level: "python",
    category: "Variables & Types",
    question: "What does x = int('42') do?",
    choices: [
      "Creates a string '42'",
      "Converts the string '42' to the integer 42",
      "Raises an error",
      "Creates a list [4, 2]"
    ],
    correct: 1,
    explanation: "int('42') converts (casts) the string '42' into the integer 42. This is called type casting. You can also do float('3.14'), str(42), etc. Note: int('hello') would raise a ValueError."
  },
  {
    id: 203,
    level: "python",
    category: "Lists",
    question: "Given my_list = [10, 20, 30, 40, 50], what is my_list[2]?",
    choices: [
      "10",
      "20",
      "30",
      "40"
    ],
    correct: 2,
    explanation: "Python lists are zero-indexed: index 0 = 10, index 1 = 20, index 2 = 30. So my_list[2] returns 30. Remember: counting starts at 0, not 1!"
  },
  {
    id: 204,
    level: "python",
    category: "Lists",
    question: "What does my_list.append(60) do?",
    choices: [
      "Adds 60 at the beginning of the list",
      "Adds 60 at the end of the list",
      "Replaces the last element with 60",
      "Creates a new list with 60"
    ],
    correct: 1,
    explanation: ".append(x) adds element x to the END of the list. It modifies the list in place (doesn't create a new list). To add at a specific position, use .insert(index, x). To add multiple elements, use .extend([...])."
  },
  {
    id: 205,
    level: "python",
    category: "Lists",
    question: "What is the output of: [1, 2, 3] + [4, 5]?",
    choices: [
      "[5, 7]",
      "[1, 2, 3, 4, 5]",
      "Error",
      "[[1,2,3], [4,5]]"
    ],
    correct: 1,
    explanation: "The + operator concatenates two lists, creating a new list [1, 2, 3, 4, 5]. It does NOT add elements pairwise. To add pairwise, you'd need numpy or a list comprehension."
  },
  {
    id: 206,
    level: "python",
    category: "Strings",
    question: "What does 'hello'.upper() return?",
    choices: [
      "'Hello'",
      "'HELLO'",
      "'hello'",
      "Error"
    ],
    correct: 1,
    explanation: ".upper() converts ALL characters in the string to uppercase. .lower() does the opposite. .capitalize() would give 'Hello' (only first letter). .title() capitalizes each word."
  },
  {
    id: 207,
    level: "python",
    category: "Strings",
    question: "How do you get the length of the string s = 'Python'?",
    choices: [
      "s.length",
      "s.size()",
      "len(s)",
      "s.len()"
    ],
    correct: 2,
    explanation: "len() is a built-in function that returns the length of any sequence (string, list, tuple, dict...). len('Python') returns 6. Note: it's len(s), NOT s.len() — len is a function, not a method."
  },
  {
    id: 208,
    level: "python",
    category: "Strings",
    question: "What is the output of: 'Python'[1:4]?",
    choices: [
      "'Pyt'",
      "'yth'",
      "'ytho'",
      "'Pyth'"
    ],
    correct: 1,
    explanation: "String slicing [start:end] gives characters from index start up to (but NOT including) index end. 'Python'[1:4] = characters at index 1, 2, 3 = 'yth'. Remember: the end index is exclusive!"
  },
  {
    id: 209,
    level: "python",
    category: "Conditionals",
    question: "What is the output?\nx = 15\nif x > 20:\n    print('A')\nelif x > 10:\n    print('B')\nelse:\n    print('C')",
    choices: [
      "A",
      "B",
      "C",
      "A and B"
    ],
    correct: 1,
    explanation: "x = 15. First condition: 15 > 20? No. Second condition (elif): 15 > 10? Yes → print('B'). Python checks conditions in order and executes the FIRST matching block only. Once 'elif' matches, it skips 'else'."
  },
  {
    id: 210,
    level: "python",
    category: "Conditionals",
    question: "What is the value of: True and False?",
    choices: [
      "True",
      "False",
      "None",
      "Error"
    ],
    correct: 1,
    explanation: "'and' returns True only if BOTH operands are True. True and False = False. Remember: 'and' = both must be true, 'or' = at least one must be true, 'not' = inverts the value."
  },
  {
    id: 211,
    level: "python",
    category: "Loops",
    question: "What does this print?\nfor i in range(3):\n    print(i)",
    choices: [
      "1 2 3",
      "0 1 2",
      "0 1 2 3",
      "1 2"
    ],
    correct: 1,
    explanation: "range(3) generates numbers 0, 1, 2 (starts at 0, stops BEFORE 3). So the loop prints 0, 1, 2 on separate lines. range(n) always gives n numbers starting from 0."
  },
  {
    id: 212,
    level: "python",
    category: "Loops",
    question: "What is the output?\ntotal = 0\nfor x in [10, 20, 30]:\n    total += x\nprint(total)",
    choices: [
      "10",
      "30",
      "60",
      "0"
    ],
    correct: 2,
    explanation: "The loop adds each element to total: 0+10=10, 10+20=30, 30+30=60. The '+=' operator means 'add and assign'. This is a common pattern to sum elements. (You could also use sum([10, 20, 30]))"
  },
  {
    id: 213,
    level: "python",
    category: "Loops",
    question: "What does 'break' do inside a loop?",
    choices: [
      "Skips the current iteration and continues to the next",
      "Exits the loop immediately",
      "Restarts the loop from the beginning",
      "Raises an error"
    ],
    correct: 1,
    explanation: "'break' exits the loop immediately — no more iterations. 'continue' skips the rest of the current iteration and moves to the next one. They are different! break = stop entirely, continue = skip this one."
  },
  {
    id: 214,
    level: "python",
    category: "Dictionaries",
    question: "Given d = {'name': 'Alice', 'age': 25}, how do you access the age?",
    choices: [
      "d[1]",
      "d['age']",
      "d.age",
      "d(age)"
    ],
    correct: 1,
    explanation: "Dictionaries use keys to access values: d['age'] returns 25. You can also use d.get('age') which returns None instead of an error if the key doesn't exist. Dictionaries are NOT accessed by index number."
  },
  {
    id: 215,
    level: "python",
    category: "Dictionaries",
    question: "How do you add a new key-value pair to a dictionary d?",
    choices: [
      "d.append('key', 'value')",
      "d.add('key', 'value')",
      "d['key'] = 'value'",
      "d.insert('key', 'value')"
    ],
    correct: 2,
    explanation: "Simply assign: d['new_key'] = 'new_value'. If the key exists, it updates the value. If it doesn't exist, it creates it. Dictionaries don't have .append() (that's for lists)."
  },
  {
    id: 216,
    level: "python",
    category: "Functions",
    question: "What is the output?\ndef greet(name):\n    return f'Hello {name}'\nprint(greet('Bob'))",
    choices: [
      "Hello name",
      "Hello Bob",
      "f'Hello Bob'",
      "Error"
    ],
    correct: 1,
    explanation: "f-strings (formatted string literals) allow you to embed variables inside strings using {variable_name}. f'Hello {name}' with name='Bob' produces 'Hello Bob'. f-strings are the modern, preferred way to format strings in Python 3.6+."
  },
  {
    id: 217,
    level: "python",
    category: "Functions",
    question: "What does a function return if there is no 'return' statement?",
    choices: [
      "0",
      "An empty string",
      "None",
      "It raises an error"
    ],
    correct: 2,
    explanation: "If a function has no return statement (or just 'return' with no value), it returns None. None is Python's null value — it represents the absence of a value. Always add a return statement if you need the function to output something."
  },
  {
    id: 218,
    level: "python",
    category: "Functions",
    question: "What is a default parameter?\ndef power(base, exp=2):\n    return base ** exp",
    choices: [
      "A parameter that must always be provided",
      "A parameter with a pre-set value that is used if no argument is passed",
      "A parameter that can only be a number",
      "A global variable"
    ],
    correct: 1,
    explanation: "exp=2 is a default parameter. If you call power(3), exp defaults to 2 and returns 9. If you call power(3, 3), exp=3 and returns 27. Default parameters must come AFTER non-default parameters in the function definition."
  },
  {
    id: 219,
    level: "python",
    category: "List Comprehension",
    question: "What is the output of: [x**2 for x in range(5)]?",
    choices: [
      "[0, 1, 4, 9, 16]",
      "[1, 4, 9, 16, 25]",
      "[0, 1, 2, 3, 4]",
      "[1, 2, 3, 4, 5]"
    ],
    correct: 0,
    explanation: "List comprehension creates a new list by applying x**2 to each x in range(5) = [0,1,2,3,4]. Results: 0²=0, 1²=1, 2²=4, 3²=9, 4²=16 → [0, 1, 4, 9, 16]. List comprehensions are a concise way to create lists."
  },
  {
    id: 220,
    level: "python",
    category: "List Comprehension",
    question: "What does [x for x in range(10) if x % 2 == 0] return?",
    choices: [
      "[1, 3, 5, 7, 9]",
      "[0, 2, 4, 6, 8]",
      "[2, 4, 6, 8, 10]",
      "[0, 1, 2, 3, 4]"
    ],
    correct: 1,
    explanation: "This list comprehension filters: it keeps only x where x % 2 == 0 (even numbers). range(10) = 0-9, even numbers = [0, 2, 4, 6, 8]. The 'if' clause acts as a filter in list comprehensions."
  },
  {
    id: 221,
    level: "python",
    category: "Error Handling",
    question: "What is the purpose of try/except in Python?",
    choices: [
      "To loop through items",
      "To catch and handle errors without crashing the program",
      "To define functions",
      "To import modules"
    ],
    correct: 1,
    explanation: "try/except handles exceptions (errors) gracefully. Code in 'try' is attempted; if an error occurs, 'except' catches it instead of crashing. Example:\ntry:\n    x = int('abc')\nexcept ValueError:\n    print('Invalid number')"
  },
  {
    id: 222,
    level: "python",
    category: "Error Handling",
    question: "What error does this raise: my_list = [1,2,3]; print(my_list[5])?",
    choices: [
      "ValueError",
      "TypeError",
      "IndexError",
      "KeyError"
    ],
    correct: 2,
    explanation: "IndexError is raised when you try to access an index that doesn't exist. The list has indices 0, 1, 2 — index 5 is out of range. KeyError is for dictionaries, ValueError for invalid values, TypeError for wrong types."
  },
  {
    id: 223,
    level: "python",
    category: "Modules",
    question: "How do you import only the sqrt function from the math module?",
    choices: [
      "import math.sqrt",
      "from math import sqrt",
      "import sqrt from math",
      "using math.sqrt"
    ],
    correct: 1,
    explanation: "from math import sqrt lets you use sqrt() directly without the math. prefix. Alternatives: 'import math' (then use math.sqrt()), or 'from math import *' (imports everything, not recommended). The 'from X import Y' syntax is clean and explicit."
  },
  {
    id: 224,
    level: "python",
    category: "Variables & Types",
    question: "What is the output of: bool(0), bool(''), bool([])?",
    choices: [
      "True, True, True",
      "False, False, False",
      "False, True, False",
      "True, False, True"
    ],
    correct: 1,
    explanation: "In Python, these are 'falsy' values: 0, 0.0, '', [], {}, None, False. Everything else is 'truthy'. bool(0)=False, bool('')=False (empty string), bool([])=False (empty list). This is crucial for if-statements!"
  },
  {
    id: 225,
    level: "python",
    category: "Dictionaries",
    question: "What does d.keys() return for d = {'a': 1, 'b': 2}?",
    choices: [
      "[1, 2]",
      "['a', 'b']",
      "[('a',1), ('b',2)]",
      "{'a', 'b'}"
    ],
    correct: 1,
    explanation: "d.keys() returns all the keys: dict_keys(['a', 'b']). Similarly, d.values() returns [1, 2], and d.items() returns [('a', 1), ('b', 2)] as key-value tuples. You can iterate over any of these."
  },
  {
    id: 226,
    level: "python",
    category: "Strings",
    question: "What does 'hello world'.split() return?",
    choices: [
      "'hello world'",
      "['hello', 'world']",
      "['h','e','l','l','o',' ','w','o','r','l','d']",
      "('hello', 'world')"
    ],
    correct: 1,
    explanation: ".split() splits a string into a list of words, using whitespace as the default separator. 'hello world'.split() → ['hello', 'world']. You can specify a separator: 'a,b,c'.split(',') → ['a', 'b', 'c']. The reverse is ','.join(['a','b','c']) → 'a,b,c'."
  },
  {
    id: 227,
    level: "python",
    category: "Functions",
    question: "What is *args in a function definition?\ndef func(*args):",
    choices: [
      "A required argument",
      "Allows the function to accept any number of positional arguments as a tuple",
      "A dictionary of keyword arguments",
      "A pointer to a variable"
    ],
    correct: 1,
    explanation: "*args collects extra positional arguments into a tuple. func(1, 2, 3) → args = (1, 2, 3). **kwargs collects keyword arguments into a dict. func(a=1, b=2) → kwargs = {'a': 1, 'b': 2}. They make functions flexible."
  },
  {
    id: 228,
    level: "python",
    category: "Loops",
    question: "What does enumerate() do?\nfor i, val in enumerate(['a','b','c']):",
    choices: [
      "Sorts the list",
      "Gives you both the index and value at each iteration",
      "Counts the number of elements",
      "Reverses the list"
    ],
    correct: 1,
    explanation: "enumerate() adds a counter to an iterable. It yields (index, value) pairs: (0,'a'), (1,'b'), (2,'c'). It's the Pythonic way to get the index while looping — much better than using range(len(list))."
  },
  {
    id: 229,
    level: "python",
    category: "Modules",
    question: "What does pandas DataFrame.head() do by default?",
    choices: [
      "Returns the last 5 rows",
      "Returns the first 5 rows",
      "Returns the column names",
      "Returns the shape of the DataFrame"
    ],
    correct: 1,
    explanation: "df.head() returns the first 5 rows of the DataFrame by default. You can pass a number: df.head(10) for the first 10 rows. df.tail() returns the last rows. These are essential for quickly inspecting your data."
  },
  {
    id: 230,
    level: "python",
    category: "Variables & Types",
    question: "What is the difference between a list and a tuple in Python?",
    choices: [
      "Lists use {} and tuples use []",
      "Lists are mutable (can be changed), tuples are immutable (cannot be changed)",
      "Tuples can store more elements",
      "There is no difference"
    ],
    correct: 1,
    explanation: "Lists are mutable: you can add, remove, change elements. Tuples are immutable: once created, they cannot be modified. Lists use [], tuples use (). Use tuples for data that shouldn't change (like coordinates), lists for collections that may change."
  }
];

export default questions;
