/**
 * Italian translations of the text that comes from the data files, keyed by the English string.
 * A string without an entry is shown in English. When you change an English string in a data
 * file, change its key here too.
 */
export const IT: Record<string, string> = {
  // ---- Themes and objectives (policy-objectives.ts) ----
  "Climate & hazards": "Clima e rischi",
  "Floods, droughts and urban heat: the focus of the current version.":
    "Alluvioni, siccità e calore urbano: il centro di questa versione.",
  "Reduce river and coastal flood risk": "Ridurre il rischio di alluvione fluviale e costiera",
  "Manage stormwater and rainfall flooding":
    "Gestire le acque meteoriche e gli allagamenti da pioggia",
  "Prepare for drought and water scarcity": "Prepararsi a siccità e scarsità d'acqua",
  "Reduce urban heat": "Ridurre il calore urbano",
  "Reduce landslide risk": "Ridurre il rischio di frana",
  "Monitor land subsidence": "Monitorare la subsidenza del suolo",
  "Reduce wildfire risk": "Ridurre il rischio di incendi",
  Water: "Acqua",
  "Monitor water resources": "Monitorare le risorse idriche",
  "Protect surface water quality": "Tutelare la qualità delle acque superficiali",
  Land: "Suolo",
  "Limit land degradation and soil sealing":
    "Limitare il degrado e l'impermeabilizzazione del suolo",
  "Green & biodiversity": "Verde e biodiversità",
  "Expand green and blue infrastructure": "Ampliare le infrastrutture verdi e blu",
  "Protect biodiversity and nature": "Tutelare biodiversità e natura",
  Air: "Aria",
  "Improve air quality": "Migliorare la qualità dell'aria",

  // ---- Satellite contribution ----
  "Direct: satellite data observe what the objective targets":
    "Diretto: i dati satellitari osservano ciò a cui mira l'obiettivo",
  "Indirect: satellite data observe a related variable that serves as a proxy":
    "Indiretto: i dati satellitari osservano una variabile collegata, usata come indicatore",
  "Partial: satellite data cover part of the objective; other data are needed for the rest":
    "Parziale: i dati satellitari coprono parte dell'obiettivo; per il resto servono altri dati",
  Direct: "Diretto",
  Indirect: "Indiretto",
  Partial: "Parziale",

  // ---- Notes on local data (dataset-links.ts) ----
  "If your city already has a more detailed terrain model, for example from LiDAR or a municipal survey, keep using it. Where there is none, the free 30 m model gives a city-wide start.":
    "Se la città ha già un modello del terreno più dettagliato, per esempio da LiDAR o da un rilievo comunale, continui a usarlo. Dove manca, il modello gratuito a 30 m offre un punto di partenza per tutta la città.",
  "If your city already has a detailed land cover or sealed-surface map, keep using it. The satellite layer adds regular, city-wide updates.":
    "Se la città ha già una carta dettagliata dell'uso del suolo o delle superfici impermeabili, continui a usarla. Lo strato satellitare aggiunge aggiornamenti regolari su tutta la città.",
  "If your city already keeps a green space or tree inventory, use it. The satellite map adds city-wide coverage and shows change over time.":
    "Se la città ha già un censimento del verde o degli alberi, lo usi. La mappa satellitare aggiunge la copertura dell'intera città e mostra i cambiamenti nel tempo.",

  // ---- Commercial products (datasets.ts) ----
  "Surface temperature of single buildings and streets, where open thermal data (38–100 m) resolve neighbourhoods.":
    "Temperatura superficiale di singoli edifici e strade, dove i dati termici gratuiti (38–100 m) distinguono solo i quartieri.",
  "Ordered on request": "Su ordinazione",
  "Sub-metre detail on single buildings, trees and streets, where a 10 m Sentinel-2 pixel mixes several objects.":
    "Dettaglio inferiore al metro su singoli edifici, alberi e strade, dove un pixel Sentinel-2 da 10 m mescola più oggetti.",
  "Bought from the archive, ordered on request or by subscription":
    "Da archivio, su ordinazione o in abbonamento",
  "Images within hours of a flood, by day or night and through clouds, where Sentinel-1 may not pass over the city in time.":
    "Immagini entro poche ore da un'alluvione, di giorno o di notte e attraverso le nuvole, quando Sentinel-1 potrebbe non passare sulla città in tempo.",
  "3.7 m detail and daily revisit, finer and more frequent than Sentinel-2 (10 m, every 5 days with two satellites).":
    "Dettaglio di 3,7 m e passaggio giornaliero, più fine e più frequente di Sentinel-2 (10 m, ogni 5 giorni con due satelliti).",
  "Bought as single images or by subscription": "Immagini singole o in abbonamento",

  // ---- Plain-language datasets (plain-language.ts) ----
  "A detailed map of the ground height": "Una mappa dettagliata dell'altezza del terreno",
  "Shows where water will flow and collect. Needed to calculate how deep and wide a flood can be.":
    "Mostra dove l'acqua scorre e si accumula. Serve per calcolare quanto può essere profonda ed estesa un'alluvione.",
  "Satellite radar maps of flooded areas": "Mappe radar satellitari delle aree allagate",
  "Shows which areas are under water during a flood, even at night or under clouds.":
    "Mostra quali aree sono sott'acqua durante un'alluvione, anche di notte o con le nuvole.",
  "Satellite images of flood water and damage": "Immagini satellitari dell'acqua e dei danni",
  "Shows where water stood and which buildings or land were damaged.":
    "Mostra dove è arrivata l'acqua e quali edifici o terreni sono stati danneggiati.",
  "Rainfall and river records": "Dati storici di pioggia e portata dei fiumi",
  "How much rain fell and how rivers behaved in the past. Helps to see how often floods happen.":
    "Quanta pioggia è caduta e come si sono comportati i fiumi in passato. Aiuta a capire quanto spesso avvengono le alluvioni.",
  "Official flood hazard maps": "Mappe ufficiali di pericolosità idraulica",
  "Maps from the authorities showing which areas can flood and how likely it is.":
    "Mappe delle autorità che indicano quali aree possono allagarsi e con quale probabilità.",
  "How wet or dry the soil is": "Quanto è umido o secco il suolo",
  "Shows whether the ground is drier or wetter than usual. Dry or saturated soil changes flood and drought risk.":
    "Mostra se il terreno è più secco o più umido del normale. Un suolo secco o saturo cambia il rischio di alluvione e di siccità.",
  "Map of sealed surfaces (asphalt, roofs) and green areas":
    "Mappa delle superfici impermeabili (asfalto, tetti) e delle aree verdi",
  "Sealed surfaces do not absorb water, so rain runs off quickly. The map shows where this happens.":
    "Le superfici impermeabili non assorbono l'acqua, che scorre via rapidamente. La mappa mostra dove succede.",
  "Map of important places that could be hit":
    "Mappa dei luoghi importanti che potrebbero essere colpiti",
  "Hospitals, schools, roads, power and water facilities. Shows what is at risk in a flood.":
    "Ospedali, scuole, strade, impianti elettrici e idrici. Mostra che cosa è a rischio in caso di alluvione.",
  "Drone images taken quickly after an event": "Immagini da drone riprese subito dopo un evento",
  "Very detailed images of an affected area, taken within hours or days.":
    "Immagini molto dettagliate dell'area colpita, riprese entro ore o giorni.",
  "Ground height map and a map of drains and pipes":
    "Mappa dell'altezza del terreno e della rete di drenaggio",
  "Shows where rainwater flows and where the drainage system may not cope.":
    "Mostra dove scorre l'acqua piovana e dove la rete di drenaggio potrebbe non reggere.",
  "Rain measurements, minute by minute": "Misure di pioggia, minuto per minuto",
  "Short, intense rain is what overloads city drains. Radar and rain gauges measure it.":
    "Sono le piogge brevi e intense a sovraccaricare le fognature. Radar e pluviometri le misurano.",
  "How hot the ground and roofs are": "Quanto sono caldi suolo e tetti",
  "Satellite measurement of surface heat. Shows the hottest parts of the city.":
    "Misura satellitare del calore superficiale. Mostra le zone più calde della città.",
  "Building shapes and heights": "Forma e altezza degli edifici",
  "Tall or dense buildings change shade, wind and heat in streets.":
    "Edifici alti o fitti cambiano ombra, vento e calore nelle strade.",
  "How much sunlight surfaces reflect": "Quanta luce solare riflettono le superfici",
  "Dark surfaces get hotter than light ones. Shows which surfaces add to the heat.":
    "Le superfici scure si scaldano più di quelle chiare. Mostra quali superfici aumentano il calore.",
  "Air temperature stations in the city": "Stazioni di temperatura dell'aria in città",
  "Local thermometers that show the real temperature people feel, street by street.":
    "Termometri locali che mostrano la temperatura reale percepita, strada per strada.",
  "Rivers, lakes and reservoirs: size and condition": "Fiumi, laghi e invasi: estensione e stato",
  "Shows how much surface water the city has and whether its quality is acceptable.":
    "Mostra quanta acqua superficiale ha la città e se la sua qualità è accettabile.",
  "Groundwater levels from monitoring wells": "Livelli di falda dai pozzi di monitoraggio",
  "Shows how much water is stored underground and whether it is falling.":
    "Mostra quanta acqua c'è nel sottosuolo e se sta diminuendo.",
  "How much water the city uses": "Quanta acqua consuma la città",
  "Supply and consumption figures. Show when demand becomes a problem during a dry period.":
    "Dati di fornitura e consumo. Mostrano quando la domanda diventa un problema nei periodi secchi.",
  "How dry the soil is for plants": "Quanto è secco il suolo per le piante",
  "Shows whether the soil where roots grow is drier than normal. One of the first signs of drought.":
    "Mostra se il suolo in cui crescono le radici è più secco del normale. Uno dei primi segnali di siccità.",
  "How healthy the plants look from space":
    "Lo stato di salute della vegetazione visto dallo spazio",
  "Satellite measure of plant health. Stressed vegetation is an early sign of drought.":
    "Misura satellitare della salute delle piante. La vegetazione in sofferenza è un segnale precoce di siccità.",
  "Heat and how much water plants are losing": "Calore e quanta acqua perdono le piante",
  "Shows heat stress on land and plants during dry periods.":
    "Mostra lo stress da calore su suolo e piante nei periodi secchi.",
  "Is it drier than usual? (rain index)": "È più secco del solito? (indice di pioggia)",
  "A simple score comparing recent rainfall with the normal for your area.":
    "Un punteggio semplice che confronta la pioggia recente con la norma della zona.",
  "Total water stored in the region": "Acqua totale immagazzinata nella regione",
  "Satellite estimate of all water stored in soil, groundwater and rivers. Coarse, but shows long dry periods.":
    "Stima satellitare di tutta l'acqua nel suolo, nelle falde e nei fiumi. Grossolana, ma mostra i lunghi periodi secchi.",
  "Size of reservoirs and lakes": "Estensione di invasi e laghi",
  "Shows whether reservoirs and lakes are shrinking.":
    "Mostra se invasi e laghi si stanno riducendo.",
  "Very early plant stress signal": "Segnale molto precoce di stress delle piante",
  "A satellite signal from plants that can show drought stress before leaves change colour.":
    "Un segnale satellitare emesso dalle piante che può mostrare lo stress da siccità prima che le foglie cambino colore.",
  "Soil moisture and weather sensors on the ground": "Sensori a terra di umidità del suolo e meteo",
  "Local sensors that check what the satellites see.":
    "Sensori locali che verificano ciò che vedono i satelliti.",
  "Surface heat and humidity for outdoor comfort":
    "Calore superficiale e umidità per il comfort all'aperto",
  "Satellite surface heat, together with air humidity, shows how comfortable streets and squares are for people on hot days.":
    "Il calore superficiale da satellite, insieme all'umidità dell'aria, mostra quanto sono vivibili strade e piazze nei giorni caldi.",
  "Map of tree shade": "Mappa dell'ombra degli alberi",
  "Shows which streets and squares have shade from trees and which have none, so new trees go where they cool most.":
    "Mostra quali strade e piazze hanno l'ombra degli alberi e quali no, così i nuovi alberi vanno dove rinfrescano di più.",
  "Very detailed satellite images on request":
    "Immagini satellitari molto dettagliate su richiesta",
  "Images sharp enough to see single trees, cars and roofs, taken when the city asks for them.":
    "Immagini abbastanza nitide da vedere singoli alberi, auto e tetti, riprese quando la città le richiede.",
  "Satellite images every day": "Immagini satellitari ogni giorno",
  "A new image of the city almost every day, to follow changes in vegetation and land use.":
    "Una nuova immagine della città quasi ogni giorno, per seguire i cambiamenti della vegetazione e dell'uso del suolo.",
  "Radar images on request, in any weather": "Immagini radar su richiesta, con qualsiasi tempo",
  "Radar images taken within hours of a flood, by day or night and through clouds.":
    "Immagini radar riprese entro poche ore da un'alluvione, di giorno o di notte e attraverso le nuvole.",
  "Detailed thermal images of streets and buildings":
    "Immagini termiche dettagliate di strade ed edifici",
  "Surface heat at the scale of single buildings, much finer than the free thermal data.":
    "Calore superficiale alla scala del singolo edificio, molto più fine dei dati termici gratuiti.",
  "Map of trees and green spaces": "Mappa di alberi e spazi verdi",
  "Shows where the city is green. Trees cool streets and soak up rain.":
    "Mostra dove la città è verde. Gli alberi rinfrescano le strade e assorbono la pioggia.",
  "Map of surfaces that let water soak in": "Mappa delle superfici che lasciano infiltrare l'acqua",
  "Shows where rain can enter the ground and where it cannot.":
    "Mostra dove la pioggia può penetrare nel terreno e dove no.",
  "List of the city's parks and green assets":
    "Elenco dei parchi e del patrimonio verde della città",
  "Your own record of parks, street trees and green areas.":
    "Il vostro registro di parchi, alberate e aree verdi.",

  // ---- Starting points and answers (readiness.ts) ----
  "Nothing yet": "Ancora niente",
  "No digital twin and no environmental data in a shared system.":
    "Nessun gemello digitale e nessun dato ambientale in un sistema condiviso.",
  "A static 3D or 2D model": "Un modello statico 3D o 2D",
  "A visual model of the city with limited analysis. Mostly fixed data.":
    "Un modello visivo della città con analisi limitate. Dati per lo più fissi.",
  "Dashboards and analysis": "Cruscotti e analisi",
  "Several datasets combined, with dashboards and basic scenario checks.":
    "Più dati combinati, con cruscotti e semplici verifiche di scenario.",
  "Forecasts and simulation": "Previsioni e simulazioni",
  "The twin forecasts or simulates how the city may change.":
    "Il gemello prevede o simula come potrebbe cambiare la città.",
  "Scenario planning for decisions": "Scenari a supporto delle decisioni",
  "Advanced scenarios that support policy or operational choices.":
    "Scenari avanzati che supportano scelte politiche od operative.",
  "Real-time and automated": "Tempo reale e automazione",
  "Live data feeds and automated decision support.":
    "Flussi di dati in tempo reale e supporto decisionale automatico.",
  Yes: "Sì",
  "Yes, it is already in our digital twin": "Sì, è già nel nostro gemello digitale",
  "Have it, not in twin": "Lo abbiamo, non nel gemello",
  "We have it, but it is not in the digital twin": "Lo abbiamo, ma non è nel gemello digitale",
  No: "No",
  "No, we do not have it": "No, non lo abbiamo",

  // ---- Budget (commercial-prices.ts) ----
  "Up to €5,000 a year": "Fino a 5.000 € l'anno",
  "€5,000 to €25,000 a year": "Da 5.000 a 25.000 € l'anno",
  "€25,000 to €100,000 a year": "Da 25.000 a 100.000 € l'anno",
  "More than €100,000 a year": "Oltre 100.000 € l'anno",
  "Not sure yet": "Non ancora deciso",
  "Airborne survey: orthophoto, LiDAR or thermal": "Rilievo aereo: ortofoto, LiDAR o termico",
  "Detail of 5 to 15 cm and, with LiDAR, an accurate 3D model of terrain, buildings and trees; a thermal camera can be flown at the same time. Repeated only every few years, so it complements rather than replaces regular satellite images.":
    "Dettaglio da 5 a 15 cm e, con il LiDAR, un modello 3D accurato di terreno, edifici e alberi; nello stesso volo si può montare una camera termica. Si ripete solo ogni pochi anni, quindi integra e non sostituisce le immagini satellitari regolari.",
  "Aerial orthophoto from an archive, finer than 10 cm":
    "Ortofoto aerea da archivio, inferiore a 10 cm",
  "Aerial orthophoto from an archive, 10 cm or coarser": "Ortofoto aerea da archivio, 10 cm o più",
  "A new crewed survey has a fixed minimum cost, typically around US$15,000 to 20,000, so its price per km² falls as the area grows; for 250 km², orthophotos were estimated at about €23 per km² at small photo scale and €180 per km² at large scale. Many regions also publish their own orthophotos and LiDAR free of charge.":
    "Un nuovo rilievo con aereo ha un costo minimo fisso, in genere 15.000–20.000 US$, quindi il prezzo al km² scende all'aumentare dell'area; per 250 km² le ortofoto sono state stimate a circa 23 €/km² a piccola scala e 180 €/km² a grande scala. Molte regioni pubblicano gratuitamente le proprie ortofoto e dati LiDAR.",
  "Sold as a yearly subscription for an area of interest, with the archive and all new images of that area; the price depends on the area and is quoted by Planet or its resellers.":
    "Venduto come abbonamento annuale per un'area di interesse, con l'archivio e tutte le nuove immagini di quell'area; il prezzo dipende dall'area ed è quotato da Planet o dai suoi rivenditori.",
  // ---- Turin example (turin-story.tsx, turin-findings.tsx) ----
  "City model and municipal data": "Modello della città e dati comunali",
  "City of Turin: CityGML 3D model and topographic database":
    "Città di Torino: modello 3D CityGML e database topografico",
  "6,000 objects in seven classes: buildings 1,988, land-use areas 1,800, vegetation 1,258, pedestrian areas 828, road segments 82, water bodies 39, bridges 5":
    "6.000 oggetti in sette classi: edifici 1.988, aree di uso del suolo 1.800, vegetazione 1.258, aree pedonali 828, tratti stradali 82, corpi idrici 39, ponti 5",
  "The model every value is attached to.": "Il modello a cui è collegato ogni valore.",
  "Airborne survey": "Rilievo aereo",
  "January 2022": "Gennaio 2022",
  "5 cm orthophoto, LiDAR, terrain and surface models (DTM, DSM)":
    "Ortofoto da 5 cm, LiDAR, modelli del terreno e della superficie (DTM, DSM)",
  "Geometry of the model, terrain and tree height.":
    "Geometria del modello, terreno e altezza degli alberi.",
  "Mobile mapping": "Mobile mapping",
  "January–February 2025": "Gennaio–febbraio 2025",
  "Road surface survey": "Rilievo del manto stradale",
  "Condition of road surfaces.": "Stato del manto stradale.",
  "Airborne thermal survey": "Rilievo termico aereo",
  "Day and night, 15–16 August 2025": "Giorno e notte, 15–16 agosto 2025",
  "About 1 m": "Circa 1 m",
  "Surface temperature of each object.": "Temperatura superficiale di ogni oggetto.",
  "PlanetScope imagery": "Immagini PlanetScope",
  "15 August 2025": "15 agosto 2025",
  "About 3 m": "Circa 3 m",
  "Summer greenness, also of small objects.": "Verde estivo, anche degli oggetti piccoli.",
  "Street-tree census": "Censimento degli alberi stradali",
  "City of Turin": "Città di Torino",
  "Street trees": "Alberate",
  "The trees shown in the 3D view.": "Gli alberi mostrati nella vista 3D.",
  "Copernicus, April and August 2018–2025": "Copernicus, aprile e agosto 2018–2025",
  "10–20 m, free": "10–20 m, gratuito",
  "Vegetation condition and an eight-year record for drought impact.":
    "Stato della vegetazione e una serie di otto anni per l'impatto della siccità.",
  "SDGSAT-1 thermal imagery": "Immagini termiche SDGSAT-1",
  "22 July 2022": "22 luglio 2022",
  "30 m, free": "30 m, gratuito",
  "An open-data comparison for surface heat.":
    "Un confronto con dati aperti per il calore superficiale.",
  "Flood hazard maps": "Mappe di pericolosità idraulica",
  "Po River District Authority (PGRA)": "Autorità di bacino distrettuale del fiume Po (PGRA)",
  "Official flood scenarios": "Scenari ufficiali di alluvione",
  "Flood exposure.": "Esposizione alle alluvioni.",
  "Flood of November 2016": "Alluvione del novembre 2016",
  "Mapped flood extent": "Estensione mappata dell'alluvione",
  "A check of flood exposure against a real event.":
    "Una verifica dell'esposizione alle alluvioni su un evento reale.",
  "European Drought Observatory": "Osservatorio europeo sulla siccità",
  "European drought monitoring": "Monitoraggio europeo della siccità",
  "A check of the drought signal.": "Una verifica del segnale di siccità.",
  "One ID per object": "Un identificativo per oggetto",
  "Every value is joined to the object it describes through the city's own identifiers.":
    "Ogni valore è collegato all'oggetto che descrive tramite gli identificativi della città.",
  "Each source for what it does best": "Ogni fonte per ciò che fa meglio",
  "Airborne data give detail on each object, Sentinel-2 a long and regular record, the official maps the flood scenarios.":
    "I dati aerei danno il dettaglio su ogni oggetto, Sentinel-2 una serie lunga e regolare, le mappe ufficiali gli scenari di alluvione.",
  "Every value with its date and scale": "Ogni valore con data e scala",
  "Each value records when it was measured and whether it describes the object itself (measured) or its surroundings (context), so that it is read at the right scale.":
    "Ogni valore registra quando è stato misurato e se descrive l'oggetto stesso (misurato) o il suo intorno (contesto), così da leggerlo alla scala giusta.",
  "Reduce river flood risk": "Ridurre il rischio di alluvione fluviale",
  "Flood exposure from the official hazard maps: 468 objects exposed, 433 of them on land.":
    "Esposizione dalle mappe ufficiali di pericolosità: 468 oggetti esposti, 433 dei quali sulla terraferma.",
  "Surface heat from the airborne thermal survey: 692 objects among the hottest by day.":
    "Calore superficiale dal rilievo termico aereo: 692 oggetti tra i più caldi di giorno.",
  "Prepare for drought": "Prepararsi alla siccità",
  "Stress of vegetation over eight summers from Sentinel-2: 639 objects affected in 2025.":
    "Stress della vegetazione in otto estati da Sentinel-2: 639 oggetti colpiti nel 2025.",
  "Low summer greenness from PlanetScope: 109 objects.":
    "Poco verde in estate da PlanetScope: 109 oggetti.",
  "of 6,000 objects (28.6%) need attention in summer 2025":
    "oggetti su 6.000 (28,6%) richiedono attenzione nell'estate 2025",
  "objects face two or more problems at once": "oggetti hanno due o più problemi insieme",
  "pedestrian areas that open satellite data could check only for flood; the airborne survey checks them all":
    "aree pedonali che i dati satellitari aperti potevano verificare solo per le alluvioni; il rilievo aereo le verifica tutte",
  "Surface heat": "Calore superficiale",
  "Among the hottest surfaces by day (airborne thermal survey)":
    "Tra le superfici più calde di giorno (rilievo termico aereo)",
  "Drought impact on vegetation": "Impatto della siccità sulla vegetazione",
  "Vegetation lost more vigour over the summer than in its usual year":
    "La vegetazione ha perso più vigore del solito durante l'estate",
  "Flood exposure": "Esposizione alle alluvioni",
  "At least 10% of the object inside the official medium-probability flood scenario":
    "Almeno il 10% dell'oggetto nello scenario ufficiale di alluvione a media probabilità",
  "Low summer greenness": "Poco verde in estate",
  "Little vegetation in August (PlanetScope, 3 m)": "Poca vegetazione ad agosto (PlanetScope, 3 m)",
  Bridges: "Ponti",
  "Water bodies": "Corpi idrici",
  "Road segments": "Tratti stradali",
  "Land-use areas": "Aree di uso del suolo",
  "Pedestrian areas": "Aree pedonali",
  Vegetation: "Vegetazione",
  Buildings: "Edifici",
  "flood exposure": "esposizione alle alluvioni",
  "surface heat": "calore superficiale",
  "drought impact": "impatto della siccità",
  "flood exposure and heat": "esposizione alle alluvioni e calore",
  "Surface heat + drought impact": "Calore superficiale + impatto della siccità",
  "32 land-use areas, 18 vegetation, 2 road segments":
    "32 aree di uso del suolo, 18 di vegetazione, 2 tratti stradali",
  "Shade and summer care of green areas, drought-tolerant planting":
    "Ombra e cura estiva delle aree verdi, piante resistenti alla siccità",
  "Surface heat + low greenness": "Calore superficiale + poco verde",
  "16 buildings, 10 land-use areas, 9 pedestrian areas, 5 road segments":
    "16 edifici, 10 aree di uso del suolo, 9 aree pedonali, 5 tratti stradali",
  "Trees and shade in hot, sealed places": "Alberi e ombra nei luoghi caldi e impermeabili",
  "Flood exposure + drought impact": "Esposizione alle alluvioni + impatto della siccità",
  "30 land-use areas, 20 vegetation": "30 aree di uso del suolo, 20 di vegetazione",
  "Planting that tolerates both wet and dry periods":
    "Piante che tollerano sia periodi umidi sia secchi",
  "Flood exposure + surface heat": "Esposizione alle alluvioni + calore superficiale",
  "17 land-use areas, 9 buildings, 8 pedestrian areas, 4 vegetation, 1 road segment":
    "17 aree di uso del suolo, 9 edifici, 8 aree pedonali, 4 di vegetazione, 1 tratto stradale",
  "Cooling that does not seal more ground: permeable and green surfaces":
    "Raffrescamento senza impermeabilizzare altro suolo: superfici permeabili e verdi",
  "Flood exposure + low greenness": "Esposizione alle alluvioni + poco verde",
  "3 land-use areas, 1 road segment": "3 aree di uso del suolo, 1 tratto stradale",
  "Removing sealed surfaces in the flood zone":
    "Rimuovere superfici impermeabili nella zona alluvionabile",
  "Flood + heat + drought": "Alluvione + calore + siccità",
  "1 land-use area, 1 vegetation": "1 area di uso del suolo, 1 di vegetazione",
  "Case for a site visit": "Caso da verificare con un sopralluogo",
  "Po drought": "Siccità del Po",
  "Green spring, then July heat": "Primavera verde, poi caldo di luglio",
};
