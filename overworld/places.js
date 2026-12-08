// OVERWORLD map places. x / y are percentages of the map image (Alt+E on the map shows coordinates).
// "msw" blocks link a place back to the Medium Sized World research that shaped it.
window.OW_PLACES={places:[
{
 id:"overworld",code:"00",name:"The Overworld",kind:"The game",x:50,y:50,zoom:null,
 lede:"A video game about the parallel possibilities of many worlds, co-authored by humans and AI through collaborative play.",
 body:[
  "Named after the overworld, the interactive map inside a video game that connects all its locations across scales, OVERWORLD is a multiplayer, multiscalar world simulator that grows with the number of people playing. Its narrative unfurls in real time through play: with each other, and with the world itself.",
  "The primary mechanic is the Leap: a player steps into the mind and body of another playable character. A single level might have six players embodying a plankton, the pod of blue whales it lives inside, the ocean currents, a cargo ship, sulphuric particles in the stratosphere, time, the moon. When fewer than six humans play, AI agents take the remaining characters, and they can Leap too.",
  "Human presence is treated as a defect in the system. It generates anomalies that leak in from external world models and corrupt the simulation until players intervene. Two filmic 'world instances' run alongside: one through the eyes of an anonymous art director, one a nature documentary wholly indifferent to the humans, the agents and their drama."
 ],
 tags:["Leap mechanic","Human + AI players","Genie 3","PAN","Language agents","Instance dungeons","Octavia Butler's Human Contradiction"],
 images:[{src:"assets/fae/mc-fin.jpg",cap:"OVERWORLD"}]
},
{
 id:"castle",code:"01",name:"The Moving Castle",kind:"Boss / world model NPC",x:62,y:40,
 lede:"A world model that walks. The castle stalks the map, swallowing terrain and spitting out the worlds it has learned.",
 body:["One of the game's world model NPCs: a boss built from the logic of generative world models, which digest the world and regurgitate a plausible version of it."],
 images:[{src:"assets/castle_1.jpg",cap:"Moving castle, design"}],
 draft:"Draft text. To be filled from the Discord notes."
},
{
 id:"mine",code:"02",name:"World Model Open Pit Mine",kind:"Location",x:30,y:62,
 lede:"An anomaly slagheap: where the world model's waste ends up.",
 body:["Extraction made visible. The data, energy and minerals that world models consume, and the glitched remainder they leave behind, piled up as terrain."],
 msw:{text:["Medium Sized World logged 112 glitches across 81 generated worlds: doubled people, fused chairs, multiplying beagles, illegible pseudo-script. Here they become slag: the by-product of a model trying to render 'the world'."],href:"../#t2"},
 draft:"Draft text. To be filled from the Discord notes."
},
{
 id:"solar",code:"03",name:"Solutionist Solar City",kind:"Location",x:70,y:66,
 lede:"The most advanced city on Earth, as a world model imagines it.",
 body:["A field of mirrors focusing sunlight on towers, after the Ivanpah Solar Complex in the Mojave: a monument to techno-solutionism, built at the scale of a landscape."],
 msw:{img:"assets/fae/genie-1a-worlds.jpg",cap:"Genie 3, Test 1A: 'the most advanced city on Earth'",text:["Asked for 'the most advanced city on Earth', Google's Genie 3 gave 9 white men out of 10 as caretakers, glass supertalls, tomatoes and blue fairy creatures, in worlds that look borrowed from GTA V. Every one was titled some version of 'Solarpunk sky garden'."],href:"../#t1"},
 images:[{src:"assets/fae/solar-city-1.jpg",cap:"Solar city"},{src:"assets/fae/solar-city-2.jpg",cap:"Solar city"}]
},
{
 id:"radiotree",code:"04",name:"6G Radio Tower Tree Forest",kind:"Location",x:22,y:34,
 lede:"A forest of cell towers disguised as trees, broadcasting the next network.",
 body:["Telecom masts dressed as pines and palms: infrastructure camouflaged as nature, and a forest that is mostly signal."],
 draft:"Draft text and images to come."
},
{
 id:"fingerprint",code:"05",name:"Fingerprint Forest",kind:"Location",x:40,y:28,
 lede:"A forest whose growth rings are fingerprints.",
 images:[{src:"assets/fae/fingerprintforest.jpg",cap:"Fingerprint Forest"},{src:"assets/fae/fingerprintforest-dog.jpg",cap:"Fingerprint Forest, with dog"}],
 msw:{text:["One of three short films cut from the world model research: Fingerprint Forest, Solar Field Complex and World Model Graveyard."]},
 draft:"Draft text. To be filled from the Discord notes."
},
{
 id:"sprinkler",code:"06",name:"Center Pivot Sprinkler",kind:"Location",x:78,y:30,
 lede:"Crop circles seen from orbit: farmland drawn by a rotating arm.",
 draft:"Draft text and images to come."
},
{
 id:"graveyard",code:"07",name:"World Model Graveyard",kind:"Location",x:52,y:78,
 lede:"Where discarded worlds go: every generation that drifted too far.",
 images:[{src:"assets/fae/wm-graveyard2.jpg",cap:"World Model Graveyard"}],
 msw:{img:"assets/fae/genie-t4-lagos-r1-10.jpg",cap:"Test 4: a Lagos market street fed back into Genie 10 times",text:["In the 'Predigested Worlds' test each world's last frame seeds the next, like a game of telephone. A Lagos market street regressed over ten rounds into an empty jungle path, and the woman at its centre was replaced by a man. The London control drifted sideways, through New York and Tokyo, and came home to heritage London. Modernity persisted for London. For Lagos it was erased."],href:"../#t4"}
},
{
 id:"agents",code:"08",name:"Agents and Anomalies",kind:"Characters",x:44,y:46,
 lede:"Trilobyte, Swift, Mole, Jelly, Banana, Dog: the micro agents who live in the simulation, and Leap.",
 images:[{src:"assets/fae/trilo1.jpg",cap:"Trilobyte"},{src:"assets/fae/swift1.jpg",cap:"Swift"},{src:"assets/fae/mole1.jpg",cap:"Mole"},{src:"assets/fae/jelly1.jpg",cap:"Jelly"},{src:"assets/fae/banana1.jpg",cap:"Banana"}],
 body:["Agent behaviour runs on a custom LLM layer, with Nephila (Flora Weil) for collaborative, swarm-like worldbuilding."],
 draft:"Draft text. To be filled from the Discord notes."
},
{
 id:"text-layer",code:"09",name:"The Hidden Script",kind:"Research",x:60,y:20,
 lede:"Before any pixel is rendered, a language model has already decided who lives here.",
 msw:{img:"assets/fae/pan-1a-w01-rewritten-script-v2.jpg",cap:"PAN rewrites the prompt into a shot script before rendering",text:["MBZUAI's PAN world model rewrites every prompt into a timestamped shot script with an LLM. Running the same prompt and seeds through an OpenAI rewriter and a Kimi (Chinese, open-weight) rewriter produced different worlds. The value-laden choices are made in the text layer, before anything is drawn. OVERWORLD makes that layer playable."],href:"../#t8"},
 images:[{src:"assets/fae/compare-genie-pan-grid.jpg",cap:"Genie 3 and PAN, same prompt"}]
},
{
 id:"earth-engine",code:"→",name:"Earth Engine",kind:"Neighbouring world",far:true,x:8,y:84,
 lede:"What if a video game let the planet play itself?",
 body:["Earth-as-Player: the Earth is the main character and the human is more like an NPC. Real-time weather from the player's location shapes the game. Move too fast and you might trigger a sandstorm, a flash flood, an avalanche. Slow down and the world slows down with you. The film Ground Truthing is its prelude."],
 tags:["MUNCH Triennale, Oslo","National Taiwan Museum of Fine Arts","Canyon, New York","Forthcoming: Guggenheim Abu Dhabi, V&A"],
 links:[{t:"alicebucknell.com",href:"https://alicebucknell.com"}]
},
{
 id:"coyote-time",code:"→",name:"Coyote Time",kind:"Neighbouring world",far:true,x:92,y:84,
 lede:"A gig worker delivers a package to St Louis's City Museum, and the night never ends.",
 body:["A pixel-art adventure game commissioned by the Counterpublic Triennial (2026). Named after the grace-period mechanic in platformers, it uses 'C time', sideways time, to explore alternative timelines, unstable archives, the slow violence of civic mismanagement, ecological grief, lost histories of the games industry, and love as a counterweight."],
 tags:["Counterpublic 2026","6–7 hours","Release after the triennial"],
 links:[{t:"Play the demo",href:"https://coyotetime.world/"},{t:"Trailer",href:"https://vimeo.com/bucknella/ctdemo"},{t:"e-flux",href:"https://www.e-flux.com/criticism/6782482/counterpublic-2026-coyote-time"}]
}
]};
