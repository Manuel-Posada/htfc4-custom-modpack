// priority: 20
// Unlocks the hidden "Arcane Paths" skill tree upon discovering Botania, Ars Nouveau, Occultism, or Waystones

const MAGIC_TRIGGERS = [
    'botania:apothecary_default',
    'botania:lexicon',
    'botania:manasteel_ingot',
    'ars_nouveau:novice_spell_book',
    'ars_nouveau:imbuement_chamber',
    'occultism:dictionary_of_spirits',
    'occultism:datura_seeds',
    'waystones:warp_stone'
]

PlayerEvents.inventoryChanged(event => {
    var itemId = event.item.id
    if (!MAGIC_TRIGGERS.includes(itemId)) return

    var player = event.player
    if (!player.persistentData.getBoolean('unlocked_arcane_paths')) {
        player.persistentData.putBoolean('unlocked_arcane_paths', true)
        event.server.runCommandSilent('puffish_skills category unlock ' + player.username + ' arcane_paths')
        event.server.runCommandSilent('puffish_skills experience add ' + player.username + ' arcane_paths 150')
        player.tell(Text.lightPurple('✦ You have awakened the Arcane Paths! Open your Skills menu (K) to view them.'))
    }
})

EntityEvents.death(event => {
    var killer = event.source.player
    if (!killer) return
    var type = event.entity.type
    var mythicBosses = [
        'iceandfire:fire_dragon',
        'iceandfire:ice_dragon',
        'iceandfire:lightning_dragon',
        'cataclysm:ignis',
        'cataclysm:ender_guardian',
        'cataclysm:netherite_monstrosity',
        'cataclysm:the_harbinger',
        'cataclysm:the_leviathan',
        'cataclysm:ancient_remnant',
        'cataclysm:maledictus',
        'alexscaves:tremorzilla',
        'alexscaves:luxtructosaurus',
        'alexscaves:hullbreaker'
    ]
    if (mythicBosses.includes(type)) {
        event.server.runCommandSilent('puffish_skills experience add ' + killer.username + ' martial_strength 250')
        event.server.runCommandSilent('puffish_skills experience add ' + killer.username + ' blade_axe 250')
        event.server.runCommandSilent('puffish_skills experience add ' + killer.username + ' vigor_endurance 200')
        if (killer.persistentData.getBoolean('unlocked_arcane_paths')) {
            event.server.runCommandSilent('puffish_skills experience add ' + killer.username + ' arcane_paths 300')
        }
        killer.tell(Text.gold('★ Mythic Victory: You gained major Skill Experience!'))
    }
})
