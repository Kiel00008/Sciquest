// Questions data structure: questions[grade][difficulty][questionIndex] = {question: "", options: [], answer: index, definition: ""}
const questions = {
    1: {
        easy: [
            {question: "What is something that is alive and can move?", options: ["Rock", "Tree", "Dog"], answer: 2, definition: "Living things are organisms that can grow, reproduce, and respond to their environment."},
            {question: "What do plants need to grow?", options: ["Water", "Cars", "Books"], answer: 0, definition: "Plants need water, sunlight, air, and nutrients from soil to grow through photosynthesis."},
            {question: "Which is a part of the body?", options: ["Wheel", "Arm", "Door"], answer: 1, definition: "The human body has many parts including arms, legs, head, and torso that work together."},
            {question: "What do animals need to live?", options: ["Food", "Toys", "Houses"], answer: 0, definition: "Animals need food for energy, water, shelter, and air to survive and stay healthy."},
            {question: "What is the weather like when it rains?", options: ["Sunny", "Rainy", "Snowy"], answer: 1, definition: "Rainy weather occurs when water droplets fall from clouds due to condensation."},
            {question: "What do we use our eyes for?", options: ["Hearing", "Seeing", "Smelling"], answer: 1, definition: "Eyes are sense organs that detect light and allow us to see colors, shapes, and movement."},
            {question: "Which animal lives in water?", options: ["Cat", "Fish", "Bird"], answer: 1, definition: "Fish are aquatic animals that live in water and breathe through gills."},
            {question: "What is day time?", options: ["When it's dark", "When the sun is up", "When it rains"], answer: 1, definition: "Daytime is when the sun is visible in the sky, providing light and warmth."},
            {question: "What do plants give us?", options: ["Oxygen", "Cars", "Computers"], answer: 0, definition: "Plants produce oxygen through photosynthesis, which animals and humans need to breathe."},
            {question: "Which is not living?", options: ["Dog", "Rock", "Tree"], answer: 1, definition: "Living things can grow, move, reproduce, and respond to their environment, unlike rocks."}
        ],
        medium: [
            {question: "What are the basic needs of humans?", options: ["Food, water, shelter", "Toys, games", "Books, pencils"], answer: 0, definition: "Humans need food for energy, water for hydration, and shelter for protection from elements."},
            {question: "Which sense organ do we use to smell?", options: ["Eyes", "Nose", "Ears"], answer: 1, definition: "The nose contains olfactory receptors that detect different scents and odors."},
            {question: "What is a habitat for animals?", options: ["School", "Forest", "Car"], answer: 1, definition: "A habitat is the natural environment where an animal lives and finds food, water, and shelter."},
            {question: "What do plants need besides water?", options: ["Sunlight", "Cars", "Books"], answer: 0, definition: "Plants need sunlight for photosynthesis, which converts light energy into chemical energy."},
            {question: "Which is a non-living thing?", options: ["Cat", "Rock", "Tree"], answer: 1, definition: "Non-living things do not grow, reproduce, or respond to their environment like living organisms."},
            {question: "What happens during night?", options: ["Sun rises", "Sun sets", "It rains"], answer: 1, definition: "Night occurs when the Earth rotates away from the sun, causing darkness."},
            {question: "What do animals use for protection?", options: ["Fur", "Wheels", "Doors"], answer: 0, definition: "Animals use fur, scales, or shells to protect themselves from predators and weather."},
            {question: "Which part of the plant makes food?", options: ["Roots", "Leaves", "Stem"], answer: 1, definition: "Leaves contain chlorophyll and perform photosynthesis to make food using sunlight."},
            {question: "What is weather?", options: ["Food", "Air condition", "Climate"], answer: 2, definition: "Weather is the daily atmospheric conditions including temperature, precipitation, and wind."},
            {question: "How many legs does a spider have?", options: ["6", "8", "10"], answer: 1, definition: "Spiders are arachnids with eight legs, unlike insects which have six."},
            {question: "What do we call baby dogs?", options: ["Kittens", "Puppies", "Cubs"], answer: 1, definition: "Baby dogs are called puppies, while baby cats are kittens and baby bears are cubs."},
            {question: "Which animal can fly?", options: ["Fish", "Bird", "Snake"], answer: 1, definition: "Birds have wings and feathers that allow them to fly through the air."},
            {question: "What is the color of the sky on a clear day?", options: ["Green", "Blue", "Red"], answer: 1, definition: "The sky appears blue due to the scattering of sunlight by the atmosphere."},
            {question: "What do we use to hear sounds?", options: ["Eyes", "Nose", "Ears"], answer: 2, definition: "Ears detect sound waves and convert them into signals that the brain interprets."},
            {question: "Which is a sense organ?", options: ["Hand", "Tongue", "Foot"], answer: 1, definition: "The tongue is a sense organ that detects taste through taste buds."},
            {question: "What do plants release?", options: ["Water", "Oxygen", "Smoke"], answer: 1, definition: "Plants release oxygen as a byproduct of photosynthesis, which animals need to breathe."},
            {question: "Which animal has a long neck?", options: ["Elephant", "Giraffe", "Lion"], answer: 1, definition: "Giraffes have long necks to reach leaves high in trees for food."},
            {question: "What is solid?", options: ["Water", "Rock", "Air"], answer: 1, definition: "Solid is a state of matter with definite shape and volume, like rocks and metals."},
            {question: "What do we call the time when sun is not visible?", options: ["Day", "Night", "Morning"], answer: 1, definition: "Night is the period when the sun is below the horizon and it is dark."},
            {question: "Which is a living thing?", options: ["Chair", "Flower", "Stone"], answer: 1, definition: "Living things can grow, reproduce, respond to stimuli, and need energy to survive."}
        ],
        hard: [
            {question: "What are the five sense organs?", options: ["Eyes, ears, nose, tongue, skin", "Hands, legs, head", "Heart, lungs"], answer: 0, definition: "Sense organs are body parts that detect stimuli from the environment, including sight, hearing, smell, taste, and touch."},
            {question: "Which animal changes color?", options: ["Lion", "Chameleon", "Elephant"], answer: 1, definition: "Chameleons can change color to blend with their surroundings for camouflage or to communicate."},
            {question: "What do roots do for plants?", options: ["Make food", "Absorb water", "Fly"], answer: 1, definition: "Roots anchor plants in soil and absorb water and nutrients essential for growth."},
            {question: "Which is not a basic need?", options: ["Food", "Water", "Television"], answer: 2, definition: "Basic needs are essential for survival, including food, water, shelter, and air, unlike television."},
            {question: "What is the main source of energy for Earth?", options: ["Moon", "Sun", "Stars"], answer: 1, definition: "The sun provides energy through light and heat, powering life and weather on Earth."},
            {question: "Which animal lives in groups called herds?", options: ["Lion", "Elephant", "Fish"], answer: 1, definition: "Elephants live in herds for protection and social interaction."},
            {question: "What do we call the study of living things?", options: ["Physics", "Biology", "Chemistry"], answer: 1, definition: "Biology is the scientific study of life, including organisms and their interactions."},
            {question: "Which sense helps us taste?", options: ["Eyes", "Tongue", "Ears"], answer: 1, definition: "The tongue detects different tastes through taste buds sensitive to sweet, sour, salty, and bitter."},
            {question: "What is the opposite of day?", options: ["Morning", "Night", "Evening"], answer: 1, definition: "Night is the period of darkness when the sun is not visible."},
            {question: "Which plant has thorns?", options: ["Rose", "Lily", "Sunflower"], answer: 0, definition: "Roses have thorns as a defense mechanism to protect against herbivores."},
            {question: "What do animals need for respiration?", options: ["Food", "Oxygen", "Light"], answer: 1, definition: "Respiration requires oxygen to break down food and release energy."},
            {question: "Which is a carnivore?", options: ["Cow", "Lion", "Rabbit"], answer: 1, definition: "Carnivores eat meat and have sharp teeth for hunting prey."},
            {question: "What is the color of healthy leaves?", options: ["Red", "Green", "Blue"], answer: 1, definition: "Leaves are green due to chlorophyll, which helps in photosynthesis."},
            {question: "Which animal has scales?", options: ["Dog", "Fish", "Bird"], answer: 1, definition: "Fish have scales that protect their skin and reduce water resistance."},
            {question: "What do we call the process of plants making food?", options: ["Respiration", "Photosynthesis", "Digestion"], answer: 1, definition: "Photosynthesis is how plants use sunlight to make food from carbon dioxide and water."},
            {question: "Which sense organ detects light?", options: ["Nose", "Eyes", "Tongue"], answer: 1, definition: "Eyes detect light and allow vision through the retina and optic nerve."},
            {question: "What is the habitat of a polar bear?", options: ["Desert", "Forest", "Arctic"], answer: 2, definition: "Polar bears live in the Arctic region, adapted to cold climates and ice."},
            {question: "Which is not a living thing?", options: ["Bacteria", "Virus", "Rock"], answer: 2, definition: "Living things grow, reproduce, and respond to environment, unlike rocks."},
            {question: "What do animals use to communicate?", options: ["Sounds", "Colors", "Shapes"], answer: 0, definition: "Animals communicate through sounds like calls, roars, or songs to warn or attract."},
            {question: "Which plant grows from seeds?", options: ["Mushroom", "Fern", "Rose"], answer: 2, definition: "Flowering plants like roses reproduce through seeds containing embryos."},
            {question: "What is the function of the heart?", options: ["Think", "Pump blood", "Digest food"], answer: 1, definition: "The heart pumps blood throughout the body to deliver oxygen and nutrients."},
            {question: "Which animal has a trunk?", options: ["Monkey", "Elephant", "Tiger"], answer: 1, definition: "Elephants use their trunk for breathing, smelling, and grasping objects."},
            {question: "What do we call the Earth's surface?", options: ["Atmosphere", "Lithosphere", "Hydrosphere"], answer: 1, definition: "The lithosphere is the solid outer layer of Earth, including continents and ocean floors."},
            {question: "Which sense helps us feel touch?", options: ["Eyes", "Skin", "Nose"], answer: 1, definition: "Skin contains receptors that detect touch, pressure, and temperature."},
            {question: "What is the color of blood?", options: ["Blue", "Red", "Green"], answer: 1, definition: "Blood is red due to hemoglobin, which carries oxygen."},
            {question: "Which animal can live in water and land?", options: ["Frog", "Fish", "Bird"], answer: 0, definition: "Frogs are amphibians that can live in water and on land."},
            {question: "What do plants need for photosynthesis?", options: ["Water, sunlight, CO2", "Food, water", "Air, soil"], answer: 0, definition: "Photosynthesis requires water, sunlight, and carbon dioxide to produce glucose and oxygen."},
            {question: "Which is a herbivore?", options: ["Lion", "Cow", "Wolf"], answer: 1, definition: "Herbivores eat plants and have flat teeth for grinding vegetation."},
            {question: "What is the study of weather called?", options: ["Geology", "Meteorology", "Astronomy"], answer: 1, definition: "Meteorology is the scientific study of weather patterns and atmospheric conditions."},
            {question: "Which animal has wings but cannot fly?", options: ["Ostrich", "Penguin", "Eagle"], answer: 1, definition: "Penguins have wings adapted for swimming, not flying."}
        ]
    },
    2: {
        easy: [
            {question: "What is a life cycle?", options: ["A cycle of life stages", "A bicycle", "A clock"], answer: 0, definition: "A life cycle is the series of changes an organism goes through from birth to reproduction and death."},
            {question: "Where do fish live?", options: ["Trees", "Water", "Sky"], answer: 1, definition: "Fish live in water, which provides them with oxygen and a habitat to swim and find food."},
            {question: "What is a habitat?", options: ["A house for animals", "Where animals live", "Animal food"], answer: 1, definition: "A habitat is the natural environment where an animal or plant lives, including food, water, and shelter."},
            {question: "Which is a solid?", options: ["Water", "Air", "Rock"], answer: 2, definition: "A solid has a definite shape and volume, like rocks, and does not flow like liquids or gases."},
            {question: "What do plants give us?", options: ["Oxygen", "Cars", "Computers"], answer: 0, definition: "Plants produce oxygen through photosynthesis, which is essential for animals and humans to breathe."},
            {question: "Which animal lives in the forest?", options: ["Fish", "Bear", "Shark"], answer: 1, definition: "Bears live in forests where they can find food, shelter, and space to roam."},
            {question: "What is liquid?", options: ["Ice", "Water", "Stone"], answer: 1, definition: "A liquid takes the shape of its container but has a definite volume, like water."},
            {question: "What do we get from rivers?", options: ["Water", "Sand", "Trees"], answer: 0, definition: "Rivers provide fresh water for drinking, irrigation, and supporting aquatic life."},
            {question: "Which is a season?", options: ["Monday", "Summer", "Car"], answer: 1, definition: "Summer is a season characterized by warm weather and longer days due to Earth's tilt."},
            {question: "What is gas?", options: ["Wood", "Air", "Metal"], answer: 1, definition: "A gas has no definite shape or volume and expands to fill its container, like air."}
        ],
        medium: [
            {question: "What happens in a butterfly's life cycle?", options: ["Egg to larva to pupa to adult", "Adult to egg", "Larva only"], answer: 0},
            {question: "Which habitat is for polar bears?", options: ["Desert", "Arctic", "Jungle"], answer: 1},
            {question: "What do animals use plants for?", options: ["Food and shelter", "Cars", "Computers"], answer: 0},
            {question: "Which state of matter can flow?", options: ["Solid", "Liquid", "Both solid and gas"], answer: 1},
            {question: "What is a source of water?", options: ["Rivers", "Mountains", "Clouds"], answer: 0},
            {question: "What causes seasons?", options: ["Earth's tilt", "Moon's phases", "Sun's size"], answer: 0},
            {question: "Which animal uses camouflage?", options: ["Lion", "Chameleon", "Elephant"], answer: 1},
            {question: "What do plants need to make food?", options: ["Sunlight", "Darkness", "Rain only"], answer: 0},
            {question: "Which is a natural resource?", options: ["Plastic", "Water", "Metal can"], answer: 1},
            {question: "What is the moon?", options: ["A star", "Earth's satellite", "A planet"], answer: 1},
            {question: "Which animal migrates?", options: ["Rock", "Birds", "Trees"], answer: 1},
            {question: "What is evaporation?", options: ["Water to gas", "Gas to water", "Solid to liquid"], answer: 0},
            {question: "Which season has snow?", options: ["Summer", "Winter", "Spring"], answer: 1},
            {question: "What do animals need for health?", options: ["Food, water, exercise", "Toys", "TV"], answer: 0},
            {question: "Which is a gas?", options: ["Oxygen", "Water", "Ice"], answer: 0},
            {question: "What is a food chain?", options: ["Chain of food", "Animals eating plants", "Plants eating animals"], answer: 1},
            {question: "Which animal lives in water?", options: ["Eagle", "Fish", "Lion"], answer: 1},
            {question: "What is condensation?", options: ["Gas to liquid", "Liquid to solid", "Solid to gas"], answer: 0},
            {question: "Which habitat is for camels?", options: ["Forest", "Desert", "Ocean"], answer: 1},
            {question: "What do stars do?", options: ["Twinkle", "Move fast", "Stay still"], answer: 0}
        ],
        hard: [
            {question: "What are the stages of a frog's life cycle?", options: ["Egg, tadpole, froglet, adult", "Adult, egg", "Tadpole only"], answer: 0},
            {question: "Which animal adapts to cold habitats?", options: ["Penguin", "Lion", "Elephant"], answer: 0},
            {question: "What is the role of decomposers in ecosystems?", options: ["Break down dead matter", "Make food", "Hunt prey"], answer: 0},
            {question: "Which changes state from solid to liquid?", options: ["Melting", "Freezing", "Evaporation"], answer: 0},
            {question: "What is groundwater?", options: ["Water in clouds", "Water underground", "Water in rivers"], answer: 1},
            {question: "What causes day and night?", options: ["Earth's rotation", "Moon's orbit", "Sun's movement"], answer: 0},
            {question: "Which animal has a symbiotic relationship?", options: ["Clownfish and anemone", "Lion and zebra", "Shark and fish"], answer: 0},
            {question: "What is photosynthesis?", options: ["Plants making food", "Animals eating", "Water cycle"], answer: 0},
            {question: "Which is a renewable resource?", options: ["Coal", "Solar energy", "Oil"], answer: 1},
            {question: "What is a lunar eclipse?", options: ["Earth blocks sun", "Moon blocks sun", "Sun blocks moon"], answer: 1},
            {question: "Which animal hibernates?", options: ["Bird", "Bear", "Fish"], answer: 1},
            {question: "What is sublimation?", options: ["Solid to gas", "Liquid to gas", "Gas to solid"], answer: 0},
            {question: "Which season has equal day and night?", options: ["Equinox", "Solstice", "Eclipse"], answer: 0},
            {question: "What is biodiversity?", options: ["Variety of life", "One type of animal", "Weather patterns"], answer: 0},
            {question: "Which is a non-renewable resource?", options: ["Wind", "Coal", "Water"], answer: 1},
            {question: "What is the water cycle?", options: ["Evaporation, condensation, precipitation", "Freezing, melting", "Boiling, cooling"], answer: 0},
            {question: "Which animal has a migration pattern?", options: ["Turtle", "Rock", "Tree"], answer: 0},
            {question: "What is an ecosystem?", options: ["Living and non-living things interacting", "Only animals", "Only plants"], answer: 0},
            {question: "Which habitat has coral reefs?", options: ["Desert", "Ocean", "Forest"], answer: 1},
            {question: "What causes tides?", options: ["Moon's gravity", "Sun's heat", "Earth's spin"], answer: 0},
            {question: "Which animal is a producer?", options: ["Plants", "Animals", "Fungi"], answer: 0},
            {question: "What is condensation?", options: ["Water vapor to liquid", "Liquid to vapor", "Solid to liquid"], answer: 0},
            {question: "Which season is hottest?", options: ["Winter", "Summer", "Spring"], answer: 1},
            {question: "What is a food web?", options: ["Interconnected food chains", "Single chain", "Plant only"], answer: 0},
            {question: "Which animal decomposes matter?", options: ["Earthworm", "Lion", "Eagle"], answer: 0},
            {question: "What is precipitation?", options: ["Rain, snow, hail", "Evaporation", "Condensation"], answer: 0},
            {question: "Which habitat is for nocturnal animals?", options: ["Daytime forest", "Night desert", "Both day and night"], answer: 2},
            {question: "What is adaptation?", options: ["Change to survive", "Eating habit", "Sleeping"], answer: 0},
            {question: "Which is a consumer?", options: ["Plants", "Animals", "Sun"], answer: 1},
            {question: "What causes weather?", options: ["Sun, air, water", "Moon", "Stars"], answer: 0}
        ]
    },
    3: {
        easy: [
            {question: "What are the parts of a plant?", options: ["Roots, stem, leaves", "Wheels, engine", "Arms, legs"], answer: 0},
            {question: "Which animal has fur?", options: ["Fish", "Bird", "Bear"], answer: 2},
            {question: "What is digestion?", options: ["Breaking down food", "Making food", "Breathing"], answer: 0},
            {question: "Which is a skeletal system?", options: ["Bones", "Muscles", "Skin"], answer: 0},
            {question: "What do roots absorb?", options: ["Water and nutrients", "Air", "Light"], answer: 0},
            {question: "Which animal has feathers?", options: ["Dog", "Bird", "Fish"], answer: 1},
            {question: "What is force?", options: ["Push or pull", "Heat", "Light"], answer: 0},
            {question: "Which landform is flat?", options: ["Mountain", "Plain", "Valley"], answer: 1},
            {question: "What is weather?", options: ["Daily conditions", "Climate", "Seasons"], answer: 0},
            {question: "Which animal has a shell?", options: ["Dog", "Turtle", "Bird"], answer: 1}
        ],
        medium: [
            {question: "What do leaves do for plants?", options: ["Make food", "Absorb water", "Grow roots"], answer: 0},
            {question: "Which system pumps blood?", options: ["Digestive", "Circulatory", "Respiratory"], answer: 1},
            {question: "What is motion?", options: ["Change in position", "Staying still", "Color change"], answer: 0},
            {question: "Which landform has water?", options: ["Mountain", "Lake", "Hill"], answer: 1},
            {question: "What causes wind?", options: ["Air movement", "Water flow", "Earth spin"], answer: 0},
            {question: "Which animal has gills?", options: ["Bird", "Fish", "Mammal"], answer: 1},
            {question: "What is the skeletal system for?", options: ["Support and protection", "Digestion", "Breathing"], answer: 0},
            {question: "Which is a water form?", options: ["River", "Mountain", "Forest"], answer: 0},
            {question: "What is climate?", options: ["Long-term weather", "Daily weather", "Season"], answer: 0},
            {question: "Which plant part stores food?", options: ["Roots", "Leaves", "Flowers"], answer: 0},
            {question: "What does the heart do?", options: ["Pumps blood", "Makes food", "Breathes"], answer: 0},
            {question: "Which force pulls objects down?", options: ["Magnetism", "Gravity", "Friction"], answer: 1},
            {question: "What is an island?", options: ["Land in water", "Water in land", "Mountain"], answer: 0},
            {question: "Which animal has lungs?", options: ["Fish", "Mammal", "Insect"], answer: 1},
            {question: "What is the digestive system for?", options: ["Breaking down food", "Pumping blood", "Breathing"], answer: 0},
            {question: "Which landform is tall?", options: ["Plain", "Mountain", "Lake"], answer: 1},
            {question: "What causes rain?", options: ["Condensation", "Evaporation", "Freezing"], answer: 0},
            {question: "Which animal has scales?", options: ["Bird", "Fish", "Mammal"], answer: 1},
            {question: "What is the respiratory system?", options: ["For breathing", "For eating", "For moving"], answer: 0},
            {question: "Which is a mountain range?", options: ["Himalayas", "Amazon", "Pacific"], answer: 0}
        ],
        hard: [
            {question: "What is the function of chlorophyll?", options: ["Makes food", "Absorbs water", "Grows roots"], answer: 0},
            {question: "Which system carries oxygen?", options: ["Digestive", "Circulatory", "Skeletal"], answer: 1},
            {question: "What is Newton's first law?", options: ["Inertia", "Force equals mass times acceleration", "Action-reaction"], answer: 0},
            {question: "Which landform is formed by volcanoes?", options: ["Plain", "Mountain", "Canyon"], answer: 1},
            {question: "What is the greenhouse effect?", options: ["Heat trapping", "Water cycle", "Wind formation"], answer: 0},
            {question: "Which animal has a closed circulatory system?", options: ["Insect", "Fish", "Mammal"], answer: 2},
            {question: "What is the role of bones?", options: ["Support, protection, movement", "Digestion", "Breathing"], answer: 0},
            {question: "Which is a continental landform?", options: ["Ocean", "Plateau", "Island"], answer: 1},
            {question: "What causes thunderstorms?", options: ["Warm air rising", "Cold air sinking", "Wind blowing"], answer: 0},
            {question: "Which plant adaptation is for desert?", options: ["Thick leaves", "Thick stems", "Wide leaves"], answer: 1},
            {question: "What is blood pressure?", options: ["Force of blood on walls", "Blood volume", "Heart rate"], answer: 0},
            {question: "Which force opposes motion?", options: ["Gravity", "Friction", "Magnetism"], answer: 1},
            {question: "What is erosion?", options: ["Wearing away of land", "Building up land", "Moving land"], answer: 0},
            {question: "Which animal has a four-chambered heart?", options: ["Fish", "Amphibian", "Mammal"], answer: 2},
            {question: "What is the function of villi?", options: ["Absorb nutrients", "Produce enzymes", "Store food"], answer: 0},
            {question: "Which landform is underwater?", options: ["Mountain", "Canyon", "Seamount"], answer: 2},
            {question: "What is the Coriolis effect?", options: ["Wind deflection", "Water evaporation", "Earth rotation"], answer: 0},
            {question: "Which adaptation helps camels?", options: ["Humps for fat", "Wings", "Gills"], answer: 0},
            {question: "What is homeostasis?", options: ["Body balance", "Growth", "Reproduction"], answer: 0},
            {question: "Which force attracts objects?", options: ["Friction", "Gravity", "Tension"], answer: 1},
            {question: "What is weathering?", options: ["Breaking down rocks", "Moving rocks", "Melting rocks"], answer: 0},
            {question: "Which animal has a three-chambered heart?", options: ["Mammal", "Reptile", "Bird"], answer: 1},
            {question: "What is the role of enzymes?", options: ["Speed up reactions", "Store energy", "Carry oxygen"], answer: 0},
            {question: "Which landform is a depression?", options: ["Hill", "Valley", "Peak"], answer: 1},
            {question: "What causes tides?", options: ["Moon and sun gravity", "Wind", "Earth spin"], answer: 0},
            {question: "Which plant has vascular tissue?", options: ["Moss", "Fern", "Algae"], answer: 1},
            {question: "What is osmosis?", options: ["Water movement", "Food digestion", "Air breathing"], answer: 0},
            {question: "Which force is contact force?", options: ["Gravity", "Friction", "Magnetism"], answer: 1},
            {question: "What is deposition?", options: ["Dropping sediment", "Eroding land", "Weathering rocks"], answer: 0},
            {question: "Which animal has a cloaca?", options: ["Mammal", "Bird", "Fish"], answer: 1}
        ]
    },
    4: {
        easy: [
            {question: "What is electricity?", options: ["Flow of electrons", "Water flow", "Air movement"], answer: 0},
            {question: "Which planet is closest to the sun?", options: ["Earth", "Mercury", "Venus"], answer: 1},
            {question: "What is a circuit?", options: ["Path for electricity", "Road for cars", "River path"], answer: 0},
            {question: "Which rock type is formed from lava?", options: ["Sedimentary", "Igneous", "Metamorphic"], answer: 1},
            {question: "What is sound?", options: ["Vibrations", "Light waves", "Heat"], answer: 0},
            {question: "Which animal has a backbone?", options: ["Insect", "Vertebrate", "Mollusk"], answer: 1},
            {question: "What is a magnet?", options: ["Attracts metal", "Makes light", "Stores water"], answer: 0},
            {question: "Which ocean is largest?", options: ["Atlantic", "Pacific", "Indian"], answer: 1},
            {question: "What is evaporation?", options: ["Liquid to gas", "Gas to liquid", "Solid to liquid"], answer: 0},
            {question: "Which sense detects sound?", options: ["Eyes", "Ears", "Nose"], answer: 1}
        ],
        medium: [
            {question: "What is the water cycle?", options: ["Evaporation, condensation, precipitation", "Freezing, melting", "Boiling, cooling"], answer: 0},
            {question: "Which planet has rings?", options: ["Mars", "Saturn", "Jupiter"], answer: 1},
            {question: "What is a conductor?", options: ["Allows electricity", "Blocks electricity", "Makes heat"], answer: 0},
            {question: "Which fossil type is from bones?", options: ["Trace", "Body", "Mold"], answer: 1},
            {question: "What is light?", options: ["Electromagnetic wave", "Sound wave", "Water wave"], answer: 0},
            {question: "Which animal is warm-blooded?", options: ["Fish", "Reptile", "Mammal"], answer: 2},
            {question: "What is a pulley?", options: ["Simple machine", "Electrical device", "Water pump"], answer: 0},
            {question: "Which continent is largest?", options: ["Africa", "Asia", "Europe"], answer: 1},
            {question: "What is condensation?", options: ["Gas to liquid", "Liquid to gas", "Solid to gas"], answer: 0},
            {question: "Which part of ear hears?", options: ["Outer", "Middle", "Inner"], answer: 2},
            {question: "What is a solar system?", options: ["Sun and planets", "Moon and stars", "Earth only"], answer: 0},
            {question: "Which rock is made of layers?", options: ["Igneous", "Sedimentary", "Metamorphic"], answer: 1},
            {question: "What is reflection?", options: ["Light bouncing", "Light bending", "Light absorbing"], answer: 0},
            {question: "Which animal has gills?", options: ["Bird", "Fish", "Mammal"], answer: 1},
            {question: "What is an insulator?", options: ["Blocks electricity", "Conducts electricity", "Makes light"], answer: 0},
            {question: "Which moon phase is full?", options: ["New", "Crescent", "Full"], answer: 2},
            {question: "What is weathering?", options: ["Breaking rocks", "Moving rocks", "Melting rocks"], answer: 0},
            {question: "Which sense detects smell?", options: ["Eyes", "Nose", "Tongue"], answer: 1},
            {question: "What is a lever?", options: ["Simple machine", "Electrical circuit", "Water system"], answer: 0},
            {question: "Which planet is red?", options: ["Venus", "Mars", "Jupiter"], answer: 1}
        ],
        hard: [
            {question: "What is the greenhouse effect?", options: ["Heat trapping by atmosphere", "Water cycle", "Wind formation"], answer: 0},
            {question: "Which planet has the most moons?", options: ["Earth", "Saturn", "Mars"], answer: 1},
            {question: "What is Ohm's law?", options: ["Voltage = current × resistance", "Force = mass × acceleration", "Energy = mass × speed²"], answer: 0},
            {question: "Which fossil shows activity?", options: ["Body fossil", "Trace fossil", "Cast fossil"], answer: 1},
            {question: "What is refraction?", options: ["Light bending", "Light reflecting", "Light absorbing"], answer: 0},
            {question: "Which animal has endothermic metabolism?", options: ["Reptile", "Mammal", "Amphibian"], answer: 1},
            {question: "What is work in physics?", options: ["Force × distance", "Force × time", "Mass × acceleration"], answer: 0},
            {question: "Which tectonic plate movement causes earthquakes?", options: ["Convergent", "Divergent", "Transform"], answer: 2},
            {question: "What is sublimation?", options: ["Solid to gas", "Liquid to gas", "Gas to solid"], answer: 0},
            {question: "Which part of eye focuses light?", options: ["Cornea", "Lens", "Retina"], answer: 1},
            {question: "What is a black hole?", options: ["Collapsed star", "Planet", "Comet"], answer: 0},
            {question: "Which rock forms from heat and pressure?", options: ["Sedimentary", "Igneous", "Metamorphic"], answer: 2},
            {question: "What is diffraction?", options: ["Light spreading", "Light reflecting", "Light absorbing"], answer: 0},
            {question: "Which animal has a cloaca?", options: ["Mammal", "Bird", "Fish"], answer: 1},
            {question: "What is superconductivity?", options: ["Zero resistance", "High resistance", "Variable resistance"], answer: 0},
            {question: "Which eclipse blocks the moon?", options: ["Solar", "Lunar", "Total"], answer: 1},
            {question: "What is chemical weathering?", options: ["Acid breaking rocks", "Wind wearing rocks", "Water freezing"], answer: 0},
            {question: "Which sense detects balance?", options: ["Eyes", "Ears", "Skin"], answer: 1},
            {question: "What is mechanical advantage?", options: ["Output force / input force", "Force × distance", "Mass × velocity"], answer: 0},
            {question: "Which planet has liquid water?", options: ["Mercury", "Earth", "Mars"], answer: 1},
            {question: "What is the Doppler effect?", options: ["Frequency change", "Light bending", "Sound reflection"], answer: 0},
            {question: "Which fossil is a hollow mold?", options: ["Cast", "Mold", "Trace"], answer: 1},
            {question: "What is polarization?", options: ["Light wave alignment", "Sound wave", "Water wave"], answer: 0},
            {question: "Which animal has a four-chambered heart?", options: ["Fish", "Amphibian", "Mammal"], answer: 2},
            {question: "What is capacitance?", options: ["Charge storage", "Current flow", "Resistance"], answer: 0},
            {question: "Which moon phase shows half?", options: ["Quarter", "Gibbous", "Crescent"], answer: 0},
            {question: "What is hydraulic action?", options: ["Water eroding rocks", "Wind blowing", "Ice cracking"], answer: 0},
            {question: "Which sense detects vibration?", options: ["Eyes", "Skin", "Taste"], answer: 1},
            {question: "What is efficiency?", options: ["Useful energy / total energy", "Force / mass", "Distance / time"], answer: 0},
            {question: "Which planet has a great red spot?", options: ["Saturn", "Jupiter", "Neptune"], answer: 1}
        ]
    },
    5: {
        easy: [
            {question: "What is a cell?", options: ["Basic unit of life", "Building block", "Organ"], answer: 0},
            {question: "Which gas do plants absorb?", options: ["Oxygen", "Carbon dioxide", "Nitrogen"], answer: 1},
            {question: "What is a mixture?", options: ["Two substances combined", "Pure substance", "Element"], answer: 0},
            {question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter"], answer: 1},
            {question: "What is a lever?", options: ["Simple machine", "Electrical device", "Water pump"], answer: 0},
            {question: "Which animal has a pouch?", options: ["Kangaroo", "Elephant", "Lion"], answer: 0},
            {question: "What is friction?", options: ["Force opposing motion", "Pulling force", "Pushing force"], answer: 0},
            {question: "Which is a renewable energy?", options: ["Coal", "Solar", "Oil"], answer: 1},
            {question: "What is a habitat?", options: ["Animal home", "Food", "Water"], answer: 0},
            {question: "Which sense detects light?", options: ["Eyes", "Ears", "Nose"], answer: 0}
        ],
        medium: [
            {question: "What is photosynthesis?", options: ["Plants making food", "Animals eating", "Water cycle"], answer: 0},
            {question: "Which element is in water?", options: ["Hydrogen", "Oxygen", "Carbon"], answer: 0},
            {question: "What is a compound?", options: ["Two elements chemically combined", "Mixture", "Pure element"], answer: 0},
            {question: "Which planet has the Great Red Spot?", options: ["Saturn", "Jupiter", "Neptune"], answer: 1},
            {question: "What is a wheel and axle?", options: ["Simple machine", "Electrical circuit", "Water system"], answer: 0},
            {question: "Which animal is a marsupial?", options: ["Koala", "Tiger", "Zebra"], answer: 0},
            {question: "What is gravity?", options: ["Pulling force", "Pushing force", "Sliding force"], answer: 0},
            {question: "Which is a fossil fuel?", options: ["Wind", "Coal", "Sun"], answer: 1},
            {question: "What is an ecosystem?", options: ["Living and non-living things", "Only animals", "Only plants"], answer: 0},
            {question: "Which part of plant makes seeds?", options: ["Roots", "Flowers", "Leaves"], answer: 1},
            {question: "What is a solution?", options: ["Evenly mixed substances", "Separated substances", "Pure substance"], answer: 0},
            {question: "Which moon phase is new?", options: ["Full", "New", "Half"], answer: 1},
            {question: "What is an inclined plane?", options: ["Ramp", "Wheel", "Pulley"], answer: 0},
            {question: "Which animal has a proboscis?", options: ["Butterfly", "Elephant", "Snake"], answer: 0},
            {question: "What is inertia?", options: ["Resistance to change", "Speed", "Force"], answer: 0},
            {question: "Which is a non-renewable resource?", options: ["Water", "Coal", "Wind"], answer: 1},
            {question: "What is a food web?", options: ["Interconnected chains", "Single chain", "Plant only"], answer: 0},
            {question: "Which sense detects taste?", options: ["Eyes", "Tongue", "Ears"], answer: 1},
            {question: "What is a wedge?", options: ["Simple machine", "Electrical device", "Water pump"], answer: 0},
            {question: "Which planet is farthest from sun?", options: ["Neptune", "Uranus", "Pluto"], answer: 0}
        ],
        hard: [
            {question: "What is cellular respiration?", options: ["Energy release from food", "Food making", "Water cycle"], answer: 0},
            {question: "Which element has atomic number 1?", options: ["Helium", "Hydrogen", "Oxygen"], answer: 1},
            {question: "What is a chemical reaction?", options: ["Substance change", "Physical change", "Mixture"], answer: 0},
            {question: "Which planet rotates on its side?", options: ["Earth", "Uranus", "Mars"], answer: 1},
            {question: "What is mechanical advantage?", options: ["Force multiplication", "Speed increase", "Energy loss"], answer: 0},
            {question: "Which animal has a placenta?", options: ["Kangaroo", "Human", "Chicken"], answer: 1},
            {question: "What is Newton's second law?", options: ["F = ma", "Inertia", "Action-reaction"], answer: 0},
            {question: "Which is geothermal energy?", options: ["Earth's heat", "Sun's heat", "Wind energy"], answer: 0},
            {question: "What is biodiversity?", options: ["Species variety", "One species", "Weather"], answer: 0},
            {question: "Which plant part absorbs water?", options: ["Roots", "Leaves", "Flowers"], answer: 0},
            {question: "What is an acid?", options: ["pH less than 7", "pH 7", "pH more than 7"], answer: 0},
            {question: "Which eclipse is total solar?", options: ["Moon blocks sun", "Earth blocks sun", "Sun blocks moon"], answer: 0},
            {question: "What is a screw?", options: ["Inclined plane wrapped", "Wheel", "Pulley"], answer: 0},
            {question: "Which animal has echolocation?", options: ["Bat", "Dog", "Cat"], answer: 0},
            {question: "What is kinetic energy?", options: ["Motion energy", "Stored energy", "Heat energy"], answer: 0},
            {question: "Which is hydroelectric power?", options: ["Water-generated electricity", "Coal electricity", "Solar electricity"], answer: 0},
            {question: "What is symbiosis?", options: ["Organisms living together", "Alone living", "Fighting"], answer: 0},
            {question: "Which sense detects pressure?", options: ["Eyes", "Skin", "Taste"], answer: 1},
            {question: "What is a gear?", options: ["Toothed wheel", "Ramp", "Pulley"], answer: 0},
            {question: "Which planet has methane atmosphere?", options: ["Venus", "Mars", "Uranus"], answer: 2},
            {question: "What is fermentation?", options: ["Anaerobic respiration", "Aerobic respiration", "Photosynthesis"], answer: 0},
            {question: "Which element is noble gas?", options: ["Oxygen", "Neon", "Carbon"], answer: 1},
            {question: "What is a catalyst?", options: ["Reaction speeder", "Reaction stopper", "Product"], answer: 0},
            {question: "Which planet has polar ice caps?", options: ["Mercury", "Mars", "Venus"], answer: 1},
            {question: "What is potential energy?", options: ["Stored energy", "Motion energy", "Heat energy"], answer: 0},
            {question: "Which is nuclear energy?", options: ["Atom splitting", "Coal burning", "Water flowing"], answer: 0},
            {question: "What is parasitism?", options: ["One benefits, one harmed", "Both benefit", "Neither benefits"], answer: 0},
            {question: "Which sense detects temperature?", options: ["Eyes", "Skin", "Smell"], answer: 1},
            {question: "What is a fulcrum?", options: ["Pivot point", "Force point", "Load point"], answer: 0},
            {question: "Which planet has the fastest winds?", options: ["Earth", "Neptune", "Saturn"], answer: 1}
        ]
    },
    6: {
        easy: [
            {question: "What is an atom?", options: ["Smallest unit of matter", "Building block", "Molecule"], answer: 0},
            {question: "Which gas makes up most of air?", options: ["Oxygen", "Nitrogen", "Carbon dioxide"], answer: 1},
            {question: "What is a solution?", options: ["Evenly mixed substances", "Separated substances", "Pure substance"], answer: 0},
            {question: "Which planet is Earth-like?", options: ["Mars", "Venus", "Mercury"], answer: 0},
            {question: "What is a screw?", options: ["Simple machine", "Electrical device", "Water pump"], answer: 0},
            {question: "Which animal has a placenta?", options: ["Kangaroo", "Human", "Chicken"], answer: 1},
            {question: "What is inertia?", options: ["Resistance to change", "Speed", "Force"], answer: 0},
            {question: "Which is geothermal energy?", options: ["Earth's heat", "Sun's heat", "Wind energy"], answer: 0},
            {question: "What is biodiversity?", options: ["Species variety", "One species", "Weather"], answer: 0},
            {question: "Which sense detects pressure?", options: ["Eyes", "Skin", "Taste"], answer: 1}
        ],
        medium: [
            {question: "What is cellular respiration?", options: ["Energy release from food", "Food making", "Water cycle"], answer: 0},
            {question: "Which element has atomic number 1?", options: ["Helium", "Hydrogen", "Oxygen"], answer: 1},
            {question: "What is a chemical reaction?", options: ["Substance change", "Physical change", "Mixture"], answer: 0},
            {question: "Which planet rotates on its side?", options: ["Earth", "Uranus", "Mars"], answer: 1},
            {question: "What is mechanical advantage?", options: ["Force multiplication", "Speed increase", "Energy loss"], answer: 0},
            {question: "Which animal has echolocation?", options: ["Bat", "Dog", "Cat"], answer: 0},
            {question: "What is Newton's second law?", options: ["F = ma", "Inertia", "Action-reaction"], answer: 0},
            {question: "Which is hydroelectric power?", options: ["Water-generated electricity", "Coal electricity", "Solar electricity"], answer: 0},
            {question: "What is symbiosis?", options: ["Organisms living together", "Alone living", "Fighting"], answer: 0},
            {question: "Which plant part absorbs water?", options: ["Roots", "Leaves", "Flowers"], answer: 0},
            {question: "What is an acid?", options: ["pH less than 7", "pH 7", "pH more than 7"], answer: 0},
            {question: "Which eclipse is total solar?", options: ["Moon blocks sun", "Earth blocks sun", "Sun blocks moon"], answer: 0},
            {question: "What is a gear?", options: ["Toothed wheel", "Ramp", "Pulley"], answer: 0},
            {question: "Which planet has methane atmosphere?", options: ["Venus", "Mars", "Uranus"], answer: 2},
            {question: "What is fermentation?", options: ["Anaerobic respiration", "Aerobic respiration", "Photosynthesis"], answer: 0},
            {question: "Which element is noble gas?", options: ["Oxygen", "Neon", "Carbon"], answer: 1},
            {question: "What is a catalyst?", options: ["Reaction speeder", "Reaction stopper", "Product"], answer: 0},
            {question: "Which planet has polar ice caps?", options: ["Mercury", "Mars", "Venus"], answer: 1},
            {question: "What is potential energy?", options: ["Stored energy", "Motion energy", "Heat energy"], answer: 0},
            {question: "Which is nuclear energy?", options: ["Atom splitting", "Coal burning", "Water flowing"], answer: 0}
        ],
        hard: [
            {question: "What is the periodic table?", options: ["Element arrangement", "Compound list", "Mixture chart"], answer: 0},
            {question: "Which particle has no charge?", options: ["Proton", "Electron", "Neutron"], answer: 2},
            {question: "What is covalent bonding?", options: ["Electron sharing", "Electron transfer", "Ion attraction"], answer: 0},
            {question: "Which planet has a retrograde rotation?", options: ["Earth", "Venus", "Mars"], answer: 1},
            {question: "What is the speed of light?", options: ["300,000 km/s", "150,000 km/s", "450,000 km/s"], answer: 0},
            {question: "Which animal has a ruminant stomach?", options: ["Human", "Cow", "Dog"], answer: 1},
            {question: "What is Newton's third law?", options: ["Action-reaction", "Inertia", "F = ma"], answer: 0},
            {question: "Which is biomass energy?", options: ["Organic matter burning", "Coal burning", "Nuclear fission"], answer: 0},
            {question: "What is genetic variation?", options: ["DNA differences", "Same DNA", "No DNA"], answer: 0},
            {question: "Which plant has stomata?", options: ["Roots", "Leaves", "Flowers"], answer: 1},
            {question: "What is a base?", options: ["pH more than 7", "pH 7", "pH less than 7"], answer: 0},
            {question: "Which eclipse is annular?", options: ["Partial solar", "Total solar", "Ring solar"], answer: 2},
            {question: "What is a compound machine?", options: ["Multiple simple machines", "One machine", "No machine"], answer: 0},
            {question: "Which planet has a magnetic field?", options: ["Mercury", "Venus", "Earth"], answer: 2},
            {question: "What is anaerobic respiration?", options: ["No oxygen needed", "Oxygen needed", "Photosynthesis"], answer: 0},
            {question: "Which element is alkali metal?", options: ["Sodium", "Chlorine", "Helium"], answer: 0},
            {question: "What is an enzyme?", options: ["Biological catalyst", "Energy source", "DNA"], answer: 0},
            {question: "Which planet has Olympus Mons?", options: ["Earth", "Mars", "Venus"], answer: 1},
            {question: "What is thermal energy?", options: ["Heat energy", "Light energy", "Sound energy"], answer: 0},
            {question: "Which is fusion reaction?", options: ["Nuclei combining", "Nuclei splitting", "Electron transfer"], answer: 0},
            {question: "What is the Big Bang theory?", options: ["Universe origin", "Earth formation", "Life origin"], answer: 0},
            {question: "Which particle is negatively charged?", options: ["Proton", "Neutron", "Electron"], answer: 2},
            {question: "What is ionic bonding?", options: ["Electron transfer", "Electron sharing", "Ion repulsion"], answer: 0},
            {question: "Which planet has the most volcanoes?", options: ["Earth", "Venus", "Mars"], answer: 1},
            {question: "What is the light year?", options: ["Distance light travels in year", "Time light takes", "Light speed"], answer: 0},
            {question: "Which animal has a four-chambered heart?", options: ["Fish", "Amphibian", "Mammal"], answer: 2},
            {question: "What is Boyle's law?", options: ["Pressure-volume relationship", "Temperature-volume", "Pressure-temperature"], answer: 0},
            {question: "Which is tidal energy?", options: ["Ocean wave power", "Wind power", "Solar power"], answer: 0},
            {question: "What is natural selection?", options: ["Survival of fittest", "Random mating", "No change"], answer: 0},
            {question: "Which plant has xylem?", options: ["Moss", "Fern", "Algae"], answer: 1},
            {question: "What is a salt?", options: ["Acid-base reaction product", "Acid only", "Base only"], answer: 0},
            {question: "Which eclipse is penumbral?", options: ["Partial lunar", "Total lunar", "Solar"], answer: 0},
            {question: "What is a lever class?", options: ["First, second, third", "One, two", "Simple, compound"], answer: 0},
            {question: "Which planet has Triton?", options: ["Uranus", "Neptune", "Pluto"], answer: 1},
            {question: "What is aerobic respiration?", options: ["Oxygen needed", "No oxygen", "Photosynthesis"], answer: 0},
            {question: "Which element is halogen?", options: ["Sodium", "Chlorine", "Helium"], answer: 1},
            {question: "What is a hormone?", options: ["Chemical messenger", "Energy source", "DNA"], answer: 0},
            {question: "Which planet has Valles Marineris?", options: ["Earth", "Mars", "Venus"], answer: 1},
            {question: "What is electrical energy?", options: ["Moving charge energy", "Heat energy", "Light energy"], answer: 0},
            {question: "Which is fission reaction?", options: ["Nuclei splitting", "Nuclei combining", "Electron sharing"], answer: 0}
        ]
    }
};

// Note: For grades 2-6, I've left the questions arrays mostly empty. In a real implementation, you'd populate them with appropriate questions based on the topics provided.

let currentGrade;
let currentDifficulty;
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let wrongAnswers = [];

// Get URL parameters
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    const regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    const results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

// Initialize quiz
function initQuiz() {
    currentGrade = parseInt(getUrlParameter('grade'));
    document.getElementById('grade-display').textContent = `Grade: ${currentGrade}`;

    // Difficulty selection event listeners
    document.getElementById('easy-btn').addEventListener('click', () => startQuiz('easy'));
    document.getElementById('medium-btn').addEventListener('click', () => startQuiz('medium'));
    document.getElementById('hard-btn').addEventListener('click', () => startQuiz('hard'));
}

function startQuiz(difficulty) {
    currentDifficulty = difficulty;
    currentQuestions = questions[currentGrade][difficulty];
    currentQuestionIndex = 0;
    score = 0;
    wrongAnswers = [];

    document.getElementById('difficulty-selection').style.display = 'none';
    document.getElementById('quiz-container').style.display = 'block';

    showQuestion();
}

function showQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    document.getElementById('question-text').textContent = question.question;
    document.getElementById('progress').textContent = `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;

    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.textContent = option;
        optionElement.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionElement);
    });

    document.getElementById('next-btn').style.display = 'none';
}

function selectOption(selectedIndex) {
    const options = document.querySelectorAll('.option');
    options.forEach((option, index) => {
        if (index === selectedIndex) {
            option.classList.add('selected');
        } else {
            option.classList.remove('selected');
        }
    });

    if (selectedIndex === currentQuestions[currentQuestionIndex].answer) {
        score++;
    } else {
        wrongAnswers.push(currentQuestions[currentQuestionIndex]);
    }

    document.getElementById('next-btn').style.display = 'block';
}

document.getElementById('next-btn').addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuestions.length) {
        showQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    document.getElementById('quiz-container').style.display = 'none';
    document.getElementById('results').style.display = 'block';
    document.getElementById('score-display').textContent = `Your score: ${score} out of ${currentQuestions.length}`;

    const wrongAnswersDiv = document.getElementById('wrong-answers') || document.createElement('div');
    wrongAnswersDiv.id = 'wrong-answers';
    if (wrongAnswers.length > 0) {
        let wrongAnswersHtml = '<h3>Review Wrong Answers:</h3><div id="wrong-list"><ul>';
        wrongAnswers.forEach(q => {
            wrongAnswersHtml += `<li><strong>${q.question}</strong><br>Correct answer: ${q.options[q.answer]}${q.definition ? '<br>' + q.definition : ''}</li>`;
        });
        wrongAnswersHtml += '</ul></div>';
        wrongAnswersDiv.innerHTML = wrongAnswersHtml;
        wrongAnswersDiv.style.display = 'block';
    } else {
        wrongAnswersDiv.innerHTML = '';
        wrongAnswersDiv.style.display = 'none';
    }
    document.getElementById('results').insertBefore(wrongAnswersDiv, document.getElementById('restart-btn'));
}

document.getElementById('restart-btn').addEventListener('click', () => {
    document.getElementById('results').style.display = 'none';
    document.getElementById('difficulty-selection').style.display = 'block';
});

document.getElementById('home-btn').addEventListener('click', () => {
    window.location.href = 'index.html';
});

// Initialize when page loads
window.addEventListener('load', initQuiz);
