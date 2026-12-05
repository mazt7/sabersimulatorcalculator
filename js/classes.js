
/* ==============================
   CLASS DATABASE
============================== */

const classData = `
Noob|0
Apprentice|2M
Soldier|150M
Paladin|11.25B
Assassin|843.75B
Warrior|63.281t
Warlord|474.6t
Berserker|3.56q
Saber|26.697q
Cyborg|200.226q
Master|1.502Q
Titan|11.263Q
Phantom|84.47Q
Shadow|633.527Q
Ghoul|4.751s
Tempest|166.301s
Elementalist|5.821S
Beast|203.719S
Dark Ninja|10.186o
Warlock|509.296o
Overlord|25.465n
Demigod|1.273d
ArchAngel|63.662d
Wraith|3.183U
Deity|159.155U
Nemesis|7.958D
Executioner|397.888D
Terminator|19.894T
Colossus|994.719T
Zeus|49.736Qt
Elf|2.487Qd
Santa|124.34Qd
Corruptor|6.217Sd
Prestige|310.85Sd
Caster|15.54St
Cyclops|777.125St
King|38.856O
Hacker|1.943N
Angel|97.141N
Minotaur|4.857v
Cerberus|242.851v
Yeti|12.143c
Samurai|607.129c
Baron|30.356kA
Detective|1.518kB
Red Baron|75.981kB
Witch|3.795kC
Gladiator|189.728kC
Purple Baron|9.486kD
Guard|711.479kD
Shadow Titan|53.361kE
Superhuman|4.002kF
Brain|300.155kF
Shadow Guard|22.512kG
Shadow Gladiator|1.688kH
Red Elf|126.628kH
Gingerbread|9.497kI
Ninja Warrior|712.282kI
Snowman|53.421kJ
Lord Of Death|4.007kK
Demonic|300.494kK
Alien|22.537kL
Ghost|1.69kM
Dracula|253.542kM
Golem|38.031kN
Dragon|5.705kO
Spirit|855.704kO
Pharaoh|128.356kP
Mummy|19.253kQ
Ape|2.888kR
Robot|433.2kR
Goblin|64.98kS
Techno|9.747kT
Golden Warrior|1.462kU
Golden Royalty|219.307kU
Demonic Imp|32.9kV
Anubis|4.93kW
Illuminati|740.2kW
Hydra|111kX
Skeleton|16.7kY
Supervillain|2.5kZ
Dark Slayer|374.7kZ
Dark Spider|56.2kAA
Troll|8.4kAB
Shark|1.3kAC
Pirate|190kAC
Kraken|28.5kAD
Genie|4.2kAE
Cobra|640kAE
Sphinx|96kAF
Dark Witch|14.4kAG
Knight|2.2kAH
Chimera|324kAH
Kitsune|48.6kAI
Odin|7.29kAJ
Cowboy|1.09kAK
Undead|164.03kAK
Satyr|24.6kAL
Hermes|3.69kAM
Hades|553.50kAM
Faun|83.1kAN
Giant|12.5kAO
Ignivar|1.87kAP
Aviator|280.5kAP
Astronaut|42.75kAQ
Poseidon|6.31kAR
Fallen Angel|946.5kAR
Gargoyle|141.9kAS
Necromancer|21.3kAT
Sentinel|3.19kAU
Reaper|479kAU
Fireborn|71.9kAV
Valkyrie|10.8kAW
Werewolf|1.62kAX
Athena|242kAX
Oni|36.4kAY
Wendigo|5.46kAZ
Frankenstein|818kAZ
Scarecrow|123kBA
Headless Horseman|18.4kBB
Doombringer|2.76kBC
Skull Emperor|414kBC
Crescent Imperion|62.1kBD
Clockwork|9.32kBE
Leviathan|1.4kBF
Trooper|210kBF
Medusa|31.5kBG
Krampus|4.72kBH
Rudolph|708kBH
Mrs Claus|106kBI
Fairy|15.9kBJ
Dryad|2.39kBK
Titanoboa|358kBK
Megalodon|53.8kBL
Mage|8.06kBM
Juggernaut|1.21kBN
Omen|181kBN
Quinotaur|27.2kBO
Sorcerer|4.08kBP
Emperor|612kBP
Poltergeist|91.8kBQ
Helios|13.8kBR
Chaos Omen|2.06kBS
Cursed Satyr|310kBS
Apollo|46.5kBT
Banshee|6.97kBU
Viking|1.05kBV
Sasquatch|157kBV
Cupid|23.5kBW
Mecha|3.53kBX
Fallen Reaper|530kBX
Ogre|79.4kBY
Chaos Emperor|11.89kBZ
Wildebeest|1.79kCA
Green Baron|268kCA
Cursed Mecha|40.19kCB
Torch|6.03kCC
Moai|904.5kCC
Cursed Mage|135.69kCD
Icarus|20.35kCE
Fallen Guard|3.05kCF
Shadow Caster|458kCF
Chaos Reaper|68.7kCG
Centaur|10.3kCH
Fallen King|1.54kCI
Cursed Mummy|231.8kCI
Agent|34.77kCJ
Golden Deity|5.21kCK
Cyber Warlord|782.37kCK
Electro|117.3kCL
Nova|17.6kCM
Lifeguard|2.64kCN
Radiance|396kCN
Mermaid|59.41kCO
Sand Guardian|8.91kCP
Surfer|1.33kCQ
Cerulean|200.51kCQ
Diver|30kCR
Combat Pilot|4.5kCS
Patriot|677kCS
Retro Warrior|102kCT
Mad Scientist|15.2kCU
Shade|2.28kCV
Shapeshifter|342.6kCV
Jester|51.4kCW
Enchanted Overlord|7.71kCX
Martian|1.15kCY
Viper|173.5kCY
Thief|26kCZ
Toxic Reaper|3.9kDA
Crimson Beast|585kDA
Abyssus|87.8kDB
Chilled King|13.2kDC
Oblivion|1.98kDD
Zenith|296kDD
Voyager|44.5kDE
Spade|6.67kDF
Goliath|1kDG
Bat|150kDG
Weeping Angel|22.5kDH
Underworld Gladiator|3.38kDI
Weeping Demon|506kDI
Apocalyptic Cyclops|75.9kDJ
Nullvoid|11.39kDK
Cursed Wendigo|1.71kDL
Eclipsed King|256kDL
Aurora Ronin|38.4kDM
Obsidian Phoenix|5.76kDN
Tidal Witch|865kDN
Galactic Voyager|130kDO
Parasite|19.5kDP
Scarlet Samurai|2.92kDQ
Immortal|438kDQ
Shadow Yeti|65.7kDR
Frostblade|9.85kDS
Gingerbread Knight|1.48kDT
`;

// Convert text data into calculator data

var classes = classData
  .trim()
  .split("\n")
  .filter(line => line.trim() !== "")
  .map((line, index) => {
    const [name, price] = line.split("|");

    return {
      number: index + 1,
      name: name.trim(),
      price: parseValue(price.trim(), true)
    };
  });


