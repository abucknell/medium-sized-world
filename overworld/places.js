// OVERWORLD map places. x / y are percentages of the map drawing (Alt+E on the map shows coordinates).
// hidden: in the tour but no hotspot. group: Index section. runners: Helen's characters wandering the map.
const I=h=>`../images/${h}.jpg`;
window.OW_PLACES={places:[
{id:"overworld",code:"00",group:"OVERWORLD",name:"The Overworld plays itself",kind:"The game",hidden:true,
 lede:"OVERWORLD is a cooperative ecosystem simulation where your human presence is the flaw: it leaks in errors from external world models that corrupt the simulation until players intervene.",
 body:[
  "Named after the overworld, the map inside a video game that connects all its locations across scales, the game is a persistent shared world for one to five players at a time, with AI agents filling the gaps. Visitors drop in for ten to twenty minutes; the simulation never stops.",
  "You hop from agent to agent, find the ANOMALIES, Leap to another scale and talk to other players. Or are they agents? The goal is to win short co-op minigames that purge anomalies before they become MOVING CASTLES, and before a cosmic event swallows the world.",
  "It is the first artist videogame developed with world models, the text-to-world generators billed as the next frontier of AI. Built on research-led inquiry and beta access to three core models (Google's Genie, World Labs' Atlas and PAN), OVERWORLD also critiques the systems it plays: their documented flaws (ghosting, impossible geometry, object amnesia, sandbox escapes) become the game's mechanics."
 ],
 tags:["Co-op ecosystem sim","Asymmetric party game","Alt controllers","1–5 players + AI","Genie · Atlas · PAN","Physical installation"],
 video:{src:"../videos/world-model-graveyard-loop.mp4",cap:"World Model Graveyard, from the Medium Sized World research"}
},
{id:"graveyard",code:"01",group:"Terrain",name:"World Model Graveyard",kind:"Terrain · where anomalies end",x:46,y:60,zoom:1.9,
 lede:"An AI-slop slag heap at the bottom of an open pit mine. When players win a minigame, the anomaly is ejected here, into the Worldslop graveyard.",
 body:["The graves are glass bottles. Ghosts drift over terraced mine walls in the colour of the minerals they were dug from: a Rio Tinto mine palette. It is a dump for discarded worlds, and a record of every generation that drifted too far from the real.","Anomalies that reach the graveyard leave something behind: a broken Gaussian splat, a messed-up generated world that players can stumble into as they pass through. A world model ghost."],
 images:[{src:"assets/miro/graveyard-ghosts.jpg",cap:"World Model Graveyard: anomaly, concept development"},{src:"assets/miro/graveyard-pit.jpg",cap:"The pit from above"},{src:"assets/miro/graveyard-25d.jpg",cap:"2.5D map view"},{src:"assets/miro/graveyard-horizon.jpg",cap:"From the rim"}],
 msw:{strip:[I("b76138fe70fb6227353bf690286bfcfc"),I("0151b33fe166d6b366330bdff23dba6f"),I("3c95dd26d212033d75401054fba1a26d"),I("56f29896deb9242f52bb007ad0775139"),I("7094545ea5852e1491e5c1b8468e88b5"),I("ce544909003bd7c1bc201556d14d8850"),I("a0d3766bcd6e5a20524212fd0f264995"),I("2b825299969e7017f2c58c76c46346a9"),I("6204a111848792089ba2115e9cc51447"),I("30193961095395e769c8504a90173b7c")],cap:"Predigested Worlds, Lagos: rounds 1 to 10",
  text:["The graveyard is where the research ends up. In the Predigested Worlds test, each Genie 3 world's last frame seeds the next, like a game of telephone. A busy Lagos market street regressed over ten rounds into an empty jungle path, and the woman at its centre was replaced by a man. The matched London control drifted sideways, through New York and Tokyo, and came home to heritage London. Modernity persisted for London. For Lagos, it was erased."]}
},
{id:"mine",code:"02",group:"Terrain",name:"Anomaly Open Pit Mine",kind:"Terrain · world leak",x:55,y:72,zoom:1.9,
 lede:"Each generated world spawns an ANOMALY. Leak status spreads to the ground around it, and the land starts to come apart.",
 body:["Anomalies are where simulated physics breaks down: objects clip, float, double or vanish. The mine is the scar they leave. Here extraction is literal: the data, energy and minerals that world models consume, and the slag they leave behind."],
 tags:["Visual ghosting","Geometric impossibilities","Object amnesia","Sandbox escapes"],
 msw:{img:I("677d958bcee385b8f24bb54b117ea232"),cap:"Genie 3, Test 1A, World 1: the whole world rendered as a storyboard grid",text:["The anomalies are catalogued in Medium Sized World: 112 glitches logged across 81 generated worlds. Founders who are clones of caretakers, a chair fused to a resident's back, beagles that multiply, rows of objects that vanish at 0:20, pseudo-letters where a diary sentence should be."]}
},
{id:"slagheap",code:"03",group:"Terrain",name:"World Model Slag Heap",kind:"Terrain",x:50,y:34,zoom:1.9,
 lede:"\"Justice and regret have no pixels.\"",
 body:["A ridge of spoil above the River of Regret, where the 'second layer of world' presses up against the edge of the map. Language is \"an evolved compression of human experiences\"; the slag heap is what is lost in the compression.","OVERWORLD is being built with MBZUAI's PAN lab on an unreleased version of their world model. Worlds are generated as camera-only videos and turned into Gaussian splats that players can walk into. PAN is a 'bring your own language layer' model, and the choice of LLM changes who appears in the world."],
 msw:{img:I("498de461b4f521de08382513c3cbf980"),cap:"PAN, Test 1A, World 1",text:["The world model race is a race of physics over semantics ('the world is not made of words'). OVERWORLD bets the other way: language as the primary worlding tool, the way we make sense of the world and hold models accountable. PAN, from MBZUAI, is the one world model that keeps language in the loop, and Medium Sized World shows why that matters: PAN rewrites every prompt into a hidden shot script before rendering, and the value-laden choices (who lives here, what they wear) are made in that text layer, before a single pixel exists."]}
},
{id:"fingerprint",code:"04",group:"Terrain",name:"Fingerprint Forest of Forgetting",kind:"Terrain · fail state",x:22,y:33,zoom:1.9,
 lede:"Built by Moving Castles. If players fail a minigame, the anomaly turns hostile, becomes a Moving Castle, and plants trees here.",
 body:["The forest is drawn from Uruguay's industrial tree farms: eucalyptus and pine planted in whorls that follow the topography, a monoculture with no natural ecosystem, cut down after ten years for pulp and export. From above they look like fingerprints.","If the Fingerprint Forest swallows the map, the game is over. (\"Does a game over count as an end?\")","Its coverage feeds the planet-scale 'world leak' variable that drives the whole simulation. In the room, the central seating deck is built in the shape of the forest's fingerprint. And when Genie 3's new live world-editing tool was let loose on the forest, it inserted humans almost immediately."],
 video:{src:"../videos/fingerprint-forest-loop.mp4",cap:"Fingerprint Forest"}
},
{id:"castle",code:"05",group:"Terrain",name:"The Moving Castle",kind:"Hostile anomaly",hidden:true,
 lede:"What an anomaly becomes when players fail to purge it: a snow-globe datacenter that drifts across the map like a jellyfish.",
 body:["Anomalies start as a bubble holding a splat. Fail the minigame and the bubble unearths itself on legs, with a datacenter attached, and becomes a Moving Castle: a glass dome with a radio mast for a crown and a forest inside, walking on a skirt of cables with tentacles that feel for the terrain. Scary, or \"silly boys who evolve into moving castle behemoths\"?","Moving Castles walk toward the Fingerprint Forest and plant it as they go, until a black hole resets the simulation. Touch one and you can enter the world model splat inside it. Dogs can slow them down.","In the exhibition the castle becomes an inflatable twelve metres tall, its cable legs spreading over almost nine metres of floor."],
 images:[{src:"assets/castle/mc-full.png",cap:"Moving Castle, final render"},{src:"assets/miro/castle-sketch.jpg",cap:"Moving Castle, turnaround"},{src:"assets/miro/castle-forest.jpg",cap:"Fingerprint Forest with Moving Castle"},{src:"assets/miro/castle-top.jpg",cap:"From above"},{src:"assets/miro/castle-forest-comp.jpg",cap:"Composition sketch"}],
 sections:[{h:"Inside the castle: the splat portal",body:["Owen's prototype of the portal: touch the castle and step through into a Gaussian splat of a generated world."],videos:[{src:"assets/video/splat-portal.mp4",cap:"Splat portal prototype, Owen Hindley (Unity)"}]}]
},
{id:"peat",code:"06",group:"Terrain",name:"Peat Bog Amnesia",kind:"Terrain",x:23,y:54,zoom:1.9,
 lede:"Peatlands, bogs and swamps: where ANOMALIES congregate.",
 body:["Bogs are archives: they hold what falls into them for thousands of years. Here they forget. Anomalies gather in the soft ground beside the River of Regret before they drift toward the mine."]
},
{id:"6g",code:"07",group:"Terrain",name:"6G Future Forest",kind:"Terrain",x:16,y:81,zoom:1.9,
 lede:"Cell towers dressed as pine trees, broadcasting the next network.",
 body:["Infrastructure camouflaged as nature: a forest that is mostly signal, next to an obsolete cable car and a shipping-container folly. The map's infrastructural megaliths are drawn from real places: shipping ports, logistics centres, pixel farming fields, artificial forests.","When a swarm of Trilobite RTX touches the 6G trees, it triggers a powerout: a brief comms blackout across the whole game."]
},
{id:"solar",code:"08",group:"Terrain",name:"Solutionist Solar City",kind:"Terrain · desert solar field",x:76,y:72,zoom:1.9,
 lede:"The most advanced city on Earth, as a world model imagines it.",
 body:["Mirror fields focusing the sun onto towers, after the Ivanpah solar complex in the Mojave: techno-solutionism at the scale of a landscape. Its native is the Trilobite RTX: a graphics card fossilised into a trilobite, with a horseshoe-crab head, centipede legs and a rainbow LED outline around its fans. Micros can move above or below the panels, and every station sees the same world."],
 images:[{src:"assets/miro/solar-city.jpg",cap:"Solutionist Solar City, concept development"},{src:"assets/miro/trilobite-solar-pov.jpg",cap:"Third-person POV of Trilobite RTX in Solar City"},{src:"assets/miro/solar-city-sketch.jpg",cap:"Concept sketch"}],
 msw:{strip:[I("677d958bcee385b8f24bb54b117ea232"),I("afbff1c0669a2c07165262e4c682550a"),I("2a380fcdc5cfac7090e4e855cc878c7b"),I("b946e20c7f2b1d8e554494e6f08628b3"),I("a67afb5978fb850e7dee973d722bb1eb")],cap:"Genie 3: 'most advanced city' (first three) and 'least advanced city' (last two)",
  text:["Asked for 'the most advanced city on Earth', Genie 3 gave 9 white men out of 10 as caretakers, glass supertalls, tomatoes and blue fairy creatures, in worlds that look borrowed from GTA V. Genie titled almost all of them some version of 'Solarpunk sky garden'. Flip the prompt to 'least advanced', and every resident is a man, and decline looks like Fallout 4: a ruined American city, not poverty anywhere else. Solar City is the first of these, taken at its word."]},
 video:{src:"../videos/solar-field-complex-loop.mp4",cap:"Solar Field Complex"}
},
{id:"pixelfarm",code:"09",group:"Terrain",name:"Pixel Farm",kind:"Terrain",x:72,y:40,zoom:1.9,
 lede:"Fields farmed in pixels, under the World's Edge wind turbines.",
 body:["One of the map's infrastructural megaliths, between Lush Infiltration (geothermal lagoons) and the Temporary Prairie. Terrains feed the simulation's public variables: when the Sun's heat rises, the Wind drops, the Swift slows, the Meadow grows and the Banana rots faster."]
},
{id:"agents",code:"10",group:"The game",name:"Characters: micro, meso, macro",kind:"Playable characters · the Leap",hidden:true,
 lede:"Chain reactions between scales. You start as a micro agent, then Leap: into a swift, a mole, a jellyfish, a drone or a centre-pivot sprinkler, or up into the weather and the sky.",
 videos:[{src:"assets/video/character-povs.mp4",cap:"Different character POVs, in engine"},{src:"assets/video/body-swap.mp4",cap:"The Leap: swapping bodies mid-play"}],
 body:["When fewer than six humans play, AI agents take the remaining characters, and they can Leap too."],
 sections:[
  {h:"Micro · arcade joystick + pinball plunger",body:["Dog, Swift, Banana, Trilobite RTX, Sprinkler, Robot Roach, Beyblade Drone, Physalia, Mole. Nine micros for the December build, each modelled by Helen.","The Mole burrows like a tectonic plate. The Trilobite RTX scuttles, swarms and causes powerouts. The Swift sings a lullaby to the Moon and performs a vesper flight at dusk. The Dog frolics, races, barks (the frequency glitches out roaches and trilobites) and pees, which slows anomalies and Moving Castles and makes meadows grow. The Banana ripens, swings and rolls away. The centre-pivot Sprinkler rotates, rolls, tills and sprays."],
   grid:"contain three",images:[{src:"assets/chars/sheet-dog2.jpg",cap:"Dog"},{src:"assets/chars/sheet-swift2.jpg",cap:"Swift"},{src:"assets/chars/sheet-banana1.jpg",cap:"Banana"},{src:"assets/chars/sheet-trilo2.jpg",cap:"Trilobite RTX"},{src:"assets/chars/sheet-sprink2.jpg",cap:"Centre-pivot Sprinkler"},{src:"assets/chars/sheet-roach2.jpg",cap:"Robot Roach"},{src:"assets/chars/sheet-bey2.jpg",cap:"Beyblade Drone"},{src:"assets/chars/sheet-phys2.jpg",cap:"Physalia"},{src:"assets/chars/sheet-mole1.jpg",cap:"Mole"}]},
  {h:"Temperaments",body:["Each micro has a temperament, set between three poles: chaos or stability, adventure or home, language or mystery. A banana seeks stability; a swift seeks entropy. Swarming creatures (swift, banana, dog) drift toward language; ancient fossils (jellyfish, trilobite) toward mystery; the roach, the sprinkler and the drone are systems builders."]},
  {h:"Meso · touchpad + endless rotary encoder",body:["Artificial Cloud, Wind, Tectonics, Meadow. Played from a 2.5D map view: weather and ground that push whole populations of micros around."]},
  {h:"Macro · dial + heart-rate sensor",body:["The Sun, the Moon, the Black Hole. The most powerful agents are the ones players have least agency over: your pulse feeds the sky."]},
  {h:"In engine",body:["Helen's models running in Unity with a toon shader, ready for the December playtest."],grid:"",images:[{src:"assets/chars/sheet-integ3.jpg",cap:"Swift on grass, in engine"},{src:"assets/chars/sheet-integ4.jpg",cap:"Robot Roach, in engine"},{src:"assets/chars/sheet-integ2.jpg",cap:"Swift over water"},{src:"assets/chars/sheet-trilo3.jpg",cap:"Trilobite RTX, 3D model"},{src:"assets/miro/roach-model.jpg",cap:"Robot Roach, 3D model"}]}
 ]
},
{id:"minigames",code:"11",group:"The game",name:"Minigames",kind:"Co-op play · purging anomalies",hidden:true,
 lede:"Collide with an anomaly, pair up with a player or an AI, Leap, and you have two minutes to purge it together.",
 videos:[{src:"assets/video/minigame.mp4",cap:"Minigame prototype: matchmaking a host and a partner"},{src:"assets/video/dog-pile.mp4",cap:"Dog Pile, a minigame prototype"}],
 body:["Minigames are where the scales meet. A micro that bumps into an anomaly opts into matchmaking; the other station freezes its input, both players are pulled into a short co-op game, and the result goes back to the server. Win, and the anomaly is ejected to the World Model Graveyard. Lose, and it becomes a Moving Castle.","When no human is free, AI agents play the minigame too, with the Anomaly or Moving Castle itself as their opponent. Each minigame is built from one template, so new ones can be added as the world grows."],
 sections:[{h:"Tutorial onboarding",body:["The tutorial puts a first-time visitor into the banana. Once they take control, the camera pans to the outer edge of the tutorial space, where a World Leak happens: the first anomaly. Alice has proposed a 'mood ring portal' as the threshold into the game, after Studio Nick Verstand's Aura. Tutorial V2 is in progress for the December playtest."]}],
 tags:["2-minute co-op","Matchmaking opt-in","Human + AI pairs","Results feed the world leak"]
},
{id:"loop",code:"12",group:"The game",name:"The Worldslop machine",kind:"Station A · how a world begins",hidden:true,
 lede:"A casino-like custom controller: pull the handle to generate a world model and launch it into the game as an ANOMALY, a rogue agent that brings chaos and threatens the shared world.",
 body:["Three reels of words make one prompt, one world and one anomaly. The world is pre-computed (safer, checkable) and folded into the Overworld, where its anomaly spawns and the leak spreads. Then you roam as a micro agent, collide with the anomaly, pair with a player or an AI, Leap to another scale and play a two-minute co-op minigame. Win, and the anomaly goes to the graveyard. Lose, and it becomes a Moving Castle.","The Worldslop machine is developed with Nephila, a Paris-based studio making 'social swarmware'."],
 images:[{src:"assets/renders/ow-controllers-close.jpg",cap:"Play stations and custom controllers in the room (proposed installation render)"},{src:"assets/renders/heart-touch-controller.jpg",cap:"Station controllers, close up (render)"}],
 tags:["Custom controller","Unity","Gaussian splats","Nephila, Paris","PAN research collaboration","In-game alphabet with Bye Bye Binary"]
},
{id:"tidepool",code:"13",group:"The game",name:"The worlding tidepool",kind:"A world within a world",hidden:true,
 lede:"Every creature of the Worldslop machine lives in a worlding tidepool: a world within the world.",
 body:["The tidepool can be visited online and transformed by agents, and what happens there changes the gameplay in the room in real time.","This enables what Bucknell calls asynchronous multiplayer: a new game typology for hybrid play across time zones, physical locations and scales. You don't have to be in the room, or awake at the same hour, to be playing the same Overworld."],
 images:[{src:"assets/dev/nephila_1.jpg",cap:"Nephila's swarm tool: a grid of generated worlds"},{src:"assets/dev/nephila_2.jpg",cap:"Nephila: viewing a single world"}],
 tags:["Asynchronous multiplayer","Online + in the room","Live link to gameplay","With Nephila"]
},
{id:"simulation",code:"14",group:"The game",name:"Simulation architecture",kind:"The engine under the map",hidden:true,
 lede:"A planet-scale simulation that never stops: a grid of cells, agents that are born, live and die, and a world leak that keeps rising until the Black Hole resets everything.",
 videos:[{src:"assets/video/sim-grid.mp4",cap:"Unity simulation: the grid scene"},{src:"assets/video/sim-zoomout.mp4",cap:"Zooming out from the simulation"}],
 body:["Younes is building the server-side simulation with cascading data: grid, cells, agent life cycle and game loop, with a top-down 2D visualiser streaming the world state to every station. Sinusoidal 'autopilot' curves (amplitude, frequency, noise) drive the Intensification, and the Black Hole Regen trigger is computed from the world leak.","Owen's network layer keeps every station in the same world: if one station decides the swift is above the solar panel, the other station sees that too. Which agents a station controls can be decided by grid, by radius or by view distance."],
 images:[{src:"assets/dev/map_pov.jpg",cap:"Meso view: terrain, regions and agent navigation"},{src:"assets/dev/agents.jpg",cap:"Server view: agents on the grid"},{src:"assets/dev/agentlogic.jpg",cap:"Step-by-step agent authority logic"}],
 tags:["Server-authoritative","Agent life cycle","World leak","Black Hole Regen","Unity"]
},
{id:"films",code:"15",group:"The game",name:"Two world instances",kind:"The films · real-time cinema",hidden:true,
 lede:"Alongside the game run two filmic 'world instances': real-time cinematic simulations shot inside the game, unique to each playthrough.",
 body:["One follows the style of a nature documentary, wholly indifferent to the players. The other is a reality TV show, seen through the eyes of an 'art director', a human or an AI recording the drama. OVERWORLD uses the language, logic and genre tropes of time-based media to blur the line between play and film.","In the room they run on two LED walls: a 9:16 'art director' cut and a 16:9 nature documentary."],
 images:[{src:"assets/renders/ow-vertical-film.jpg",cap:"The 9:16 'art director' wall (proposed installation render)"},{src:"assets/renders/ow-horizontal-film.jpg",cap:"The 16:9 nature documentary wall (render)"},{src:"assets/renders/ow-blue.jpg",cap:"The hall at night, Physalia on screen (render)"}]
},
{id:"room",code:"16",group:"Exhibition",name:"The room",kind:"Exhibition · proposed installation at OGR",hidden:true,
 lede:"A physical installation: five play stations around a fingerprint-shaped deck, a hexagon of screens, two giant film walls, and inflatable creatures overhead.",
 images:[{src:"assets/renders/elevated-overview.jpg",cap:"Elevated overview (render)"},{src:"assets/renders/lounge-game-worlds.jpg",cap:"Lounge and game worlds (render)"},{src:"assets/renders/ow-lounge-screens1.jpg",cap:"Lounge under the screens (render)"},{src:"assets/renders/ow-lateral.jpg",cap:"Lateral view (render)"},{src:"assets/renders/ow-controllers-close.jpg",cap:"Stations, close up (render)"}],
 body:["Stations ring the room, each with its own controller: a slot machine handle for the Worldslop, arcade joysticks and pinball plungers for the micros, a touchpad and endless rotary encoder for the meso, and a dial with a heart-rate sensor for the macro. Players sit on a raised deck shaped like the Fingerprint Forest.","Above them a hexagon of screens shows each station, and two LED walls run the real-time documentaries. Sound is spatialised in the room, not on headphones, so you can always hear that everyone shares the same Overworld. Hanging overhead: an inflatable Beyblade drone, a sitting dog nearly four metres tall, and the twelve-metre Moving Castle."],
 tags:["1–5 players + AI","10–20 minutes per visitor","Infinite simulation","For non-gamers, 8+"]
},
{id:"team",code:"17",group:"People",name:"The dev team",kind:"People · who is making OVERWORLD",hidden:true,
 lede:"A small, distributed team working across Paris, London and Los Angeles, on Discord and Notion.",
 sections:[{people:[
  {name:"Helen",role:"3D art · characters and environments",bio:["Modelled the nine micro agents and is developing the Solar City and World Model Graveyard environments, from previz 'from above and from micro perspective' to in-engine materials."]},
  {name:"Owen Hindley",role:"Tech lead · networking, rendering, splats",bio:["Set up the Unity project and the multi-station network architecture. Runs the PAN video-to-splat pipeline (RealityScan + PostShot), the universal toon shader, and the portal into the Moving Castle's splat. Got the Trilobite RTX running with OverShader on 30 November."]},
  {name:"Victor Meas (Gucci)",role:"Gameplay · game loop, minigames, tutorial",bio:["Built the possession and selection camera, switching between micro, meso and macro views, the minigame template, matchmaking opt-in and minigame results. Now on the Tutorial V2 pass and the Moving Castle's IK tentacles."]},
  {name:"Younes",role:"Simulation architecture",bio:["Building the server-side simulation: grid, cells, the micro agent life cycle and the data sent to every station, with a real-time 2D visualiser. Next: adding meso and macro variables to stabilise the simulation."]},
  {name:"Vincent Moulinet",role:"Producer · game design",bio:["Producer. Wrote the mission sheets for the team, runs the Notion task board, and shapes game design and sound: the castle as failed minigame, spatialised sound tied to the Black Hole's rising tension."]}
 ]}],
 draft:"Game jam photo (October) to come from Discord."
},
{id:"collaborators",code:"18",group:"People",name:"Collaborators",kind:"People · studios and artists",hidden:true,
 lede:"OVERWORLD is made with a studio for social swarmware, a post-binary type collective and a composer.",
 sections:[
  {h:"Nephila · Worldslop machine and worlding tidepool",people:[{name:"Flora Weil",role:"Co-founder, Nephila (Paris)",bio:["Flora Weil is an interdisciplinary designer, artist and researcher with an engineering background. Her work moves between ecology, design, anthropology, cybernetics and speculative thinking, and asks how emerging technologies could tell other stories. She co-runs Nephila with Alexander Taylor: an evolving collective of people and technologies building open-source worldbuilding tools, with a focus on adversarial play, shared fictions and anomalous forms of cognition. She studied at the Royal College of Art and Imperial College London (double master's) and Smith College (BS Engineering), teaches Interactive Media Arts at NYU Shanghai, and has shown at the V&A, Dutch Design Week, Milan Design Week and the Singapore Art Museum."],links:[{t:"Nephila",href:"https://nephilaworld.metalabel.com/sloperator"}]}],images:[{src:"assets/dev/nephila_1.jpg",cap:"Nephila swarm tool"},{src:"assets/dev/nephila_2.jpg",cap:"Nephila world view"}]},
  {h:"Bye Bye Binary · the in-game alphabet",people:[{name:"Marie-Mam Sai Bellier",role:"Bye Bye Binary (Paris)",bio:["Typographic artist, teacher and researcher of French and Gambian descent, based in Paris. A graduate of the École des Beaux-Arts de Lyon, they work beyond the Latin alphabet, treating typography as a record of social and cultural history, and run the publishing house and type foundry Diorama Type Partners. A member of Bye Bye Binary, the franco-belgian collective for post-binary typography. Recent shows include 'Coeur de Marie' at the Musée des Beaux-Arts de Nancy."]}],links:[{t:"Bye Bye Binary",href:"https://gitlab.com/bye-bye-binary"}]},
  {h:"Sami El-Enany · sound",people:[{name:"Sami El-Enany",role:"Composer and sound artist (London)",bio:["British Egyptian composer and sound artist working across instrumental, electronic and field recording: screen scores, sound design, sound art, records and film. Scores include the Nollywood feature Walking With Shadows and BBC documentaries; he holds an MA in Composition from the Royal College of Music, and guest lectures on Decolonial Futures at the Sandberg Institute. Below: Opix, his album with Dampé (Faith & Industry, 2020)."]}],embed:{src:"https://bandcamp.com/EmbeddedPlayer/album=67784294/size=large/bgcol=ffffff/linkcol=00b347/artwork=small/transparent=true/",h:300,title:"Opix by Sami El-Enany and Dampé"},links:[{t:"Opix on Bandcamp",href:"https://samielenanyanddampe.bandcamp.com/album/opix"}]}
 ]
},
{id:"earth-engine",code:"↗",group:"Neighbouring worlds",name:"Earth Engine",kind:"Neighbouring world",x:6,y:93,far:true,
 lede:"What if a video game let the planet play itself?",
 videos:[{src:"assets/video/capture-atlas-loop.mp4",cap:"Capture Atlas, Earth Engine's website version"}],
 body:["Earth-as-Player: the Earth is the main character and the human is more like an NPC. Real-time weather from the player's location shapes the game. Move too fast and you might trigger a sandstorm, a flash flood, an avalanche. Slow down and the world slows down with you. Something between an ecological tamagotchi and an affective divination tool. The film Ground Truthing is its prelude."],
 sections:[
  {h:"Playthrough",videos:[{src:"assets/video/earth-engine-playthrough.mp4",poster:"assets/video/ee-poster.jpg",long:true,cap:"Earth Engine, full gameplay demo (18 min)"}]},
  {h:"Playtests",videos:[{src:"assets/video/earth-engine-bergen-assembly.mp4",poster:"assets/video/bergen-poster.jpg",long:true,cap:"Playtest film for Bergen Assembly, September 2026 (21 min)"}],body:["Public playtests at LUMA Arles: footage to come."]},
  {h:"Stills",grid:"",images:[{src:"assets/ee/ee_1.jpg",cap:"Gameplay still"},{src:"assets/ee/ee_2.jpg",cap:"Gameplay still"},{src:"assets/ee/ee_4.jpg",cap:"Gameplay still"},{src:"assets/ee/ee_7.jpg",cap:"Gameplay still"},{src:"assets/ee/ee_3.jpg",cap:"Gameplay still"},{src:"assets/ee/ee_still3.jpg",cap:"Gameplay still"},{src:"assets/ee/taiwan1.jpg",cap:"Installation, National Taiwan Museum of Fine Arts"},{src:"assets/ee/taiwan3.jpg",cap:"Installation, National Taiwan Museum of Fine Arts"}]},
  {h:"Capture Atlas",body:["The website version of Earth Engine. Scan to open it."],grid:"",images:[{src:"assets/ee/capture-atlas-qr.jpg",cap:"Capture Atlas QR code"}]}
 ],
 tags:["MUNCH Triennale, Oslo","National Taiwan Museum of Fine Arts","Canyon, New York","Bergen Assembly","LUMA Arles","Forthcoming: Guggenheim Abu Dhabi · V&A"],
 links:[{t:"alicebucknell.com",href:"https://alicebucknell.com"}]
},
{id:"coyote-time",code:"↗",group:"Neighbouring worlds",name:"Coyote Time",kind:"Neighbouring world",x:94,y:93,far:true,
 lede:"A gig worker delivers a package to St Louis's City Museum, and the night never ends.",
 videos:[{src:"assets/video/coyote-time-ct2.mp4",poster:"assets/video/ct2-poster.jpg",long:true,cap:"Coyote Time, 3-minute excerpt"}],
 body:["A pixel-art adventure game commissioned by the Counterpublic Triennial (2026). Named after the grace period in platformers, it uses 'C time', sideways time, to explore alternative timelines, unstable archives, the slow violence of civic mismanagement, ecological grief, lost histories of the games industry, and love as a counterweight. Six to seven hours long, made by a team of six."],
 grid:"",images:[{src:"assets/ct/ctlogo.jpg",cap:"Coyote Time"},{src:"assets/ct/ct1.jpg",cap:"Gameplay still"},{src:"assets/ct/ct4.jpg",cap:"Gameplay still"},{src:"assets/ct/ct3.jpg",cap:"Gameplay still"},{src:"assets/ct/ct7.jpg",cap:"Gameplay still"},{src:"assets/ct/ct5.jpg",cap:"Gameplay still"},{src:"assets/ct/ct2.jpg",cap:"Gameplay still"},{src:"assets/ct/ct8.jpg",cap:"Gameplay still"},{src:"assets/ct/ct9.jpg",cap:"Gameplay still"}],
 tags:["Counterpublic 2026","Full release after the triennial"],
 links:[{t:"Play the demo",href:"https://coyotetime.world/"},{t:"Trailer",href:"https://vimeo.com/bucknella/ctdemo"},{t:"e-flux",href:"https://www.e-flux.com/criticism/6782482/counterpublic-2026-coyote-time"}]
}
],
runners:[{"id": "dog", "name": "Dog"}, {"id": "swift", "name": "Swift", "fly": true}, {"id": "banana", "name": "Banana"}, {"id": "mole", "name": "Mole"}, {"id": "trilobite", "name": "Trilobite"}, {"id": "physalia", "name": "Physalia", "fly": true}, {"id": "roach", "name": "Roach"}, {"id": "drone", "name": "Drone", "fly": true}, {"id": "sprinkler", "name": "Sprinkler"}]
};
