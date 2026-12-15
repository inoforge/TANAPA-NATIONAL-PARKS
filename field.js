// Park slugs follow TANAPA’s directory. Map coordinates are approximate centres.
const parks = [
  ['arusha','Arusha','Mountains',36.84,-3.23,'On the slopes of Mount Meru, forest gives way to grassland and the Momella Lakes. Look for black-and-white colobus monkeys high in the branches and giraffes on the open ground.','A guided walk with views of Meru.'],
  ['burigi-chato','Burigi-Chato','Water',31.32,-2.52,'A chain of lakes cuts through woodlands and grassland west of Lake Victoria. Lake Burigi draws hippos, crocodiles and waterbirds to its shores.','Birdwatching along the lake margins.'],
  ['gombe','Gombe','Forest',29.63,-4.68,'Steep forested valleys lead down to the shore of Lake Tanganyika. A guide can help you find signs of chimpanzees and listen for their calls in the canopy.','A guided chimpanzee trek from the lakeshore.'],
  ['ibanda-kyerwa','Ibanda-Kyerwa','Savanna',30.63,-1.26,'In the far northwest, rocky hills and stretches of open grassland meet the Kagera River. Watch for impala, zebra and herds of buffalo on the plains.','A game drive through the Kagera landscape.'],
  ['katavi','Katavi','Savanna',31.87,-6.93,'Floodplains fill with water in the rains. As they dry out, buffalo and elephants return to the Katuma River and hippos crowd into the remaining pools.','The changing water levels of the Katuma River.'],
  ['kilimanjaro','Kilimanjaro','Mountains',37.36,-3.07,'Climbing Kilimanjaro takes you through rainforest, moorland and alpine desert before the final ascent to Uhuru Peak. At 5,895 metres, the summit is the highest point in Africa.','A multi-day guided climb with time to acclimatise.','kilimanjaro','The summit above the clouds'],
  ['kitulo','Kitulo','Mountains',33.89,-9.08,'High in the southern hills, summer rains bring the Kitulo Plateau into flower. Orchids and lilies grow among the grasses, with birds of prey circling overhead.','Wildflower walks in the wet season.'],
  ['lake-manyara','Lake Manyara','Water',35.81,-3.57,'The Rift Valley escarpment rises above Lake Manyara. In a single drive you can pass from groundwater forest through acacia woodland to the edge of a shallow alkaline lake.','Forest birds, elephants and seasonal flocks of flamingos.','roller','Forest and lakeshore birds'],
  ['mahale','Mahale Mountains','Forest',29.95,-6.26,'Forested ridges descend to the clear waters of Lake Tanganyika. Chimpanzees travel between fruiting trees, sometimes leaving just a distant rustle as a clue to their whereabouts.','A guided forest trek to look for chimpanzees.','chimpanzee','Chimpanzees of the mountain forest'],
  ['mikumi','Mikumi','Savanna',37.18,-7.38,'The Mkata floodplain opens between mountain ranges. Giraffes pick their way through acacias while zebras, wildebeest and buffalo share the open grassland.','A game drive on the Mkata floodplain.'],
  ['mkomazi','Mkomazi','Savanna',38.1,-4.05,'The dry country below the Pare and Usambara mountains shelters long-necked gerenuks and fringe-eared oryx. The park is also home to black rhino conservation work.','Ask the park about guided visits to the rhino sanctuary.'],
  ['nyerere','Nyerere','Water',37.85,-8.18,'The Rufiji River feeds channels, lakes and floodplains in southern Tanzania. A boat trip brings the low banks into view, where crocodiles bask and elephants come to drink.','A guided boat safari on the Rufiji.','rufiji','Channels of the Rufiji River'],
  ['ruaha','Ruaha','Savanna',34.7,-7.65,'The Great Ruaha River runs past granite outcrops and baobabs. In the dry season elephants dig for water in sandy channels and lions rest in the shade near the river.','Elephants and large predators along the river.','ruaha','Elephants on the riverbank'],
  ['rubondo','Rubondo Island','Water',31.84,-2.3,'On the southwestern side of Lake Victoria, a forest canopy reaches almost to the water. Fish eagles call above the shore and sitatunga antelopes slip into the reeds.','Boat trips along the wooded shoreline.'],
  ['rumanyika-karagwe','Rumanyika-Karagwe','Forest',30.79,-1.53,'A river winds along the valley floor between steep wooded slopes in the Kagera region. Forest, swamp and savanna sit close together, each with different birdlife.','Birdwatching where the forest meets the wetland.'],
  ['saadani','Saadani','Water',38.77,-6.03,'Savanna and coastal forest reach the Indian Ocean. Along the Wami River, mangroves and sandbanks provide cover for birds, hippos and crocodiles.','A coastal game drive and a guided river trip.'],
  ['saanane','Saanane Island','Water',32.9,-2.54,'A short boat ride from Mwanza leads to a rocky island in Lake Victoria. Walking trails wind between granite boulders with views across the lake.','A guided island walk and a look out for rock hyraxes.'],
  ['Serengeti','Serengeti','Savanna',34.84,-2.35,'Rain and fresh grass set the pace of the Great Migration. Wildebeest and zebra move between the southern plains and the northern river crossings, while lions hold territories year-round.','The shifting herds of the Great Migration.','herd','The Great Migration'],
  ['Tarangire','Tarangire','Savanna',35.95,-4.0,'Old baobabs tower above the grass in northern Tanzania. During the dry months, elephant families follow well-worn paths to the Tarangire River, often crossing the open ground in single file.','Elephant families among ancient baobabs.','baobab','Baobabs and elephant herds'],
  ['udzungwa','Udzungwa Mountains','Forest',36.75,-7.82,'The Eastern Arc forests shelter primates found in very few places, including the Sanje mangabey. Trails climb past waterfalls to views across the Kilombero Valley.','A guided hike to Sanje Falls.'],
  ['ugalla-river','Ugalla River','Water',31.82,-5.72,'The Ugalla River bends through miombo woodland and floodplains. When the water recedes, isolated pools draw elephants, antelope and waterbirds.','A dry-season drive by the river.']
].map(([slug,name,terrain,lng,lat,notes,highlight,image,caption])=>({
  id:slug.toLowerCase(),slug,name,terrain,lng,lat,notes,highlight,image,caption
}));

const wildlife = [
  {name:'Elephant',sw:'Tembo',species:'Loxodonta africana',habitat:'Savanna and woodland',park:'tarangire',photo:'portrait.jpg',alt:'An elephant’s face and tusk in profile',text:'Elephant families travel along familiar paths, often led by an older female. In dry riverbeds they dig for water, leaving small pools that other animals can use.'},
  {name:'Lion',sw:'Simba',species:'Panthera leo',habitat:'Grassland and scrub',park:'serengeti',photo:'lion.webp',alt:'A male lion resting on a rock in Serengeti',text:'On the Serengeti plains, a granite outcrop makes a fine lookout. Lions often rest on these rocks during the heat of the day and become more active as dusk falls.'},
  {name:'Giraffe',sw:'Twiga',species:'Giraffa tippelskirchi',habitat:'Open woodland',park:'arusha',photo:'giraffe.webp',alt:'A Masai giraffe in the Serengeti',text:'A giraffe curls its long tongue around a twig and strips the leaves from between the thorns. Look for the irregular, deeply cut edges of the Masai giraffe’s patches.'},
  {name:'Chimpanzee',sw:'Sokwe',species:'Pan troglodytes',habitat:'Tropical forest',park:'mahale',photo:'chimpanzee.webp',alt:'Two chimpanzees in the branches of a fig tree',text:'Listen for a rising chorus of calls in the forests above Lake Tanganyika. Chimpanzees use these calls to stay in touch as smaller groups spread out to search for fruit.'},
  {name:'Roller',sw:'Lilac-breasted roller',species:'Coracias caudatus',habitat:'Open woodland',park:'lake-manyara',photo:'roller.webp',alt:'A lilac-breasted roller perched on a branch',text:'A flash of turquoise wings often gives this bird away. It hunts from an exposed perch, swooping down to catch beetles and grasshoppers before returning to its branch.'}
];

const credits = [
  {
    "label": "Serengeti grassland",
    "source": "https://commons.wikimedia.org/wiki/File:Serengeti-Landscape-2012.JPG",
    "author": "Bjørn Christian Tørrissen",
    "license": "CC BY-SA 3.0",
    "licenseURL": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  {
    "label": "Serengeti river",
    "source": "https://commons.wikimedia.org/wiki/File:Serengeti_-_Stefan_Swanepoel.jpg",
    "author": "Stefan Swanepoel (Swanepoel at English Wikipedia)",
    "license": "CC BY-SA 3.0",
    "licenseURL": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  {
    "label": "Mount Kilimanjaro",
    "source": "https://commons.wikimedia.org/wiki/File:Mlima_Kilimanjaro.jpg",
    "author": "Alfred Shauri",
    "license": "CC BY-SA 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  {
    "label": "Ruaha",
    "source": "https://commons.wikimedia.org/wiki/File:Purple_On_The_River.jpg",
    "author": "Brian Harries",
    "license": "CC BY 2.0",
    "licenseURL": "https://creativecommons.org/licenses/by/2.0"
  },
  {
    "label": "Lion",
    "source": "https://commons.wikimedia.org/wiki/File:020_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg",
    "author": "© Giles Laurent, gileslaurent.com",
    "license": "CC BY-SA 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  {
    "label": "Giraffe",
    "source": "https://commons.wikimedia.org/wiki/File:Masai_Giraffe%2C_Serengeti_National_Park%2C_Tanzania_%282010%29.jpg",
    "author": "SajjadF",
    "license": "CC BY 3.0",
    "licenseURL": "https://creativecommons.org/licenses/by/3.0"
  },
  {
    "label": "Serengeti migration",
    "source": "https://commons.wikimedia.org/wiki/File:Wildebeest_Migration_in_Serengeti_National_Park,_Tanzania.jpg",
    "author": "Daniel Rosengren",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0"
  },
  {
    "label": "Lilac-breasted roller",
    "source": "https://commons.wikimedia.org/wiki/File:Lilac-breasted_roller%2C_Lake_Manyara_National_Park_%282015%29.jpg",
    "author": "John Mackenzie Burke",
    "license": "CC BY-SA 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  {
    "label": "Chimpanzees",
    "source": "https://commons.wikimedia.org/wiki/File:Adult_male_chimps_in_mahale.jpg",
    "author": "Caelio",
    "license": "CC BY-SA 3.0",
    "licenseURL": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  {
    "label": "Tarangire baobab",
    "source": "https://commons.wikimedia.org/wiki/File:Baobab_in_Tarangire_NP.jpg",
    "author": "Jorge Láscar from Melbourne, Australia",
    "license": "CC BY 2.0",
    "licenseURL": "https://creativecommons.org/licenses/by/2.0"
  },
  {
    "label": "Rufiji basin",
    "source": "https://commons.wikimedia.org/wiki/File:TZ_Selous_Game_Reserve_Aeroview.JPG",
    "author": "User: (WT-shared) Digr at wts wikivoyage",
    "license": "CC BY-SA 3.0",
    "licenseURL": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  {
    "label": "Tarangire river valley",
    "source": "https://commons.wikimedia.org/wiki/File:Tarangine_%2862%29.jpg",
    "author": "xorge",
    "license": "CC BY-SA 2.0",
    "licenseURL": "https://creativecommons.org/licenses/by-sa/2.0"
  }
];
