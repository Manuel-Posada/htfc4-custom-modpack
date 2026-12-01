// priority: 20
// Meta 3.3 (Rebalanceo Abierto) - Magia Oculta, Paralela y 100% Obtenible en HardRock TFC 4 (1.20.1)
// Sin cuellos de botella de Acero Negro ni tuneles lineales:
//   - Botania:      Era 2 temprana (Cobre / Bronce + Twilight Forest o Alquimia TFC)
//   - Ars Nouveau:  Era 2 media    (Hierro Forjado / Laton + Amatista — independiente de Botania)
//   - Occultism:    Era 2-3        (Plata / Hierro Forjado + Amatista — independiente de Acero Negro)
//   - Waystones:    Juego Medio    (3 rutas magicas alternativas: Botania O Ars O Occultism)
//   - Tombstone:    Sinergia directa desbloqueada por Occultism (Otherstone / Spirit Gem / Ashes)

ServerEvents.recipes(event => {
    // =========================================================================
    // 1. UNIFICACION GENERAL VANILLA -> TAGS TFC EN MAGIA, WAYSTONES Y TOMBSTONE
    // =========================================================================
    var modsToUnify = [
        'botania', 'mythicbotany', 'botanicalmachinery',
        'ars_nouveau', 'ars_elemental', 'ars_creo', 'ars_additions', 'starbunclemania',
        'occultism', 'waystones', 'tombstone'
    ]
    modsToUnify.forEach(m => {
        event.replaceInput({ mod: m }, 'minecraft:iron_ingot', '#forge:ingots/wrought_iron')
        event.replaceInput({ mod: m }, 'minecraft:gold_ingot', '#forge:ingots/gold')
        event.replaceInput({ mod: m }, 'minecraft:copper_ingot', '#forge:ingots/copper')
        event.replaceInput({ mod: m }, 'minecraft:diamond', '#forge:gems/diamond')
        event.replaceInput({ mod: m }, 'minecraft:cobblestone', '#forge:cobblestone')
        event.replaceInput({ mod: m }, 'minecraft:stone', '#forge:stone')
        event.replaceInput({ mod: m }, 'minecraft:stone_bricks', '#forge:stone_bricks')
        event.replaceInput({ mod: m }, 'minecraft:glass', '#forge:glass')
        event.replaceInput({ mod: m }, 'minecraft:leather', '#forge:leather')
    })

    // =========================================================================
    // 2. BOTANIA (Era 2 temprana - Independiente: Twilight Forest o Alquimia TFC)
    // =========================================================================
    event.remove({ id: 'botania:fertilizer_dye' })
    event.shaped('2x botania:fertilizer', [
        'ASD',
        'BFB',
        'DSA'
    ], {
        A: 'tfc:powder/wood_ash',
        S: 'tfc:powder/saltpeter',
        D: '#forge:dyes',
        B: 'minecraft:bone_meal',
        F: 'tfc:powder/flux'
    }).id('custom:botania/fertilizer_tfc_alchemy')

    event.remove({ id: 'botania:apothecary_default' })
    event.shaped('botania:apothecary_default', [
        'SPS',
        ' C ',
        'KKK'
    ], {
        S: '#forge:stone',
        P: '#botania:petals',
        C: 'tfc:metal/sheet/copper',
        K: '#forge:cobblestone'
    }).id('custom:botania/apothecary_tfc')

    // Pure Daisy compatible nativamente con roca cruda y troncos de TFC
    event.custom({
        type: 'botania:pure_daisy',
        input: { type: 'tag', tag: 'tfc:rock/raw' },
        output: { name: 'botania:livingrock' }
    }).id('custom:botania/pure_daisy_tfc_livingrock')

    event.custom({
        type: 'botania:pure_daisy',
        input: { type: 'tag', tag: 'tfc:logs_that_log' },
        output: { name: 'botania:livingwood_log' }
    }).id('custom:botania/pure_daisy_tfc_livingwood')

    // =========================================================================
    // 3. ARS NOUVEAU (Era 2 media - Independiente, Hierro Forjado + Laton + Amatista)
    // =========================================================================
    event.remove({ id: 'ars_nouveau:novice_spell_book' })
    event.shaped('ars_nouveau:novice_spell_book', [
        'IAI',
        'RBR',
        'ITI'
    ], {
        I: 'tfc:metal/ingot/wrought_iron',
        A: 'minecraft:amethyst_shard',
        R: 'tfc:metal/sheet/brass',
        B: 'minecraft:book',
        T: 'ars_nouveau:sourceberry_bush'
    }).id('custom:ars/novice_spell_book_open')

    event.remove({ id: 'ars_nouveau:imbuement_chamber' })
    event.shaped('ars_nouveau:imbuement_chamber', [
        'ASA',
        'RGR',
        'ASA'
    ], {
        A: '#forge:logs/archwood',
        S: '#forge:stone',
        R: 'tfc:metal/sheet/brass',
        G: 'create:cogwheel'
    }).id('custom:ars/imbuement_chamber_open')

    // Respaldo contra mala suerte RNG para retoños de Archwood (sin depender de Botania)
    event.shaped('ars_nouveau:blue_archwood_sapling', [
        ' B ',
        'ASA',
        ' B '
    ], {
        B: 'ars_nouveau:sourceberry_bush',
        A: 'minecraft:amethyst_shard',
        S: '#minecraft:saplings'
    }).id('custom:ars/archwood_sapling_fallback')

    // =========================================================================
    // 4. OCCULTISM (Era 2-3 - Independiente: Plata + Amatista + Ceniza TFC)
    // =========================================================================
    // Semillas de Datura 100% obtenibles en TFC desde Era 2-3 (ya no requiere Acero Negro!)
    event.shaped('2x occultism:datura_seeds', [
        ' A ',
        'ISI',
        ' W '
    ], {
        A: 'minecraft:amethyst_shard',
        I: 'tfc:metal/ingot/silver',
        S: '#forge:seeds',
        W: 'tfc:powder/wood_ash'
    }).id('custom:occultism/datura_seeds_tfc')

    event.remove({ id: 'occultism:crafting/dictionary_of_spirits' })
    event.shaped('occultism:dictionary_of_spirits', [
        ' S ',
        'DKD',
        ' S '
    ], {
        S: 'tfc:metal/sheet/silver',
        D: 'occultism:datura_seeds',
        K: 'minecraft:book'
    }).id('custom:occultism/dictionary_of_spirits_open')

    // Spiritfire funcionando nativamente con rocas crudas y retoños de TFC
    event.custom({
        type: 'occultism:spirit_fire',
        ingredient: { tag: 'tfc:rock/raw' },
        result: { item: 'occultism:otherstone' }
    }).id('custom:occultism/spirit_fire_tfc_otherstone')

    event.custom({
        type: 'occultism:spirit_fire',
        ingredient: { tag: 'minecraft:saplings' },
        result: { item: 'occultism:otherworld_sapling_natural' }
    }).id('custom:occultism/spirit_fire_tfc_otherworld_sapling')

    // =========================================================================
    // 5. WAYSTONES (Juego Medio - 3 Rutas Magicas Paralelas: Botania / Ars / Occultism)
    // =========================================================================
    event.remove({ id: 'waystones:warp_stone' })
    event.remove({ id: 'waystones:waystone' })

    // Ruta 1: Botania (Mana Pearl)
    event.shaped('waystones:warp_stone', [
        'ABA',
        'BMB',
        'ABA'
    ], {
        A: 'minecraft:amethyst_shard',
        B: 'tfc:metal/sheet/brass',
        M: 'botania:mana_pearl'
    }).id('custom:waystones/warp_stone_botania')

    // Ruta 2: Ars Nouveau (Source Gem)
    event.shaped('waystones:warp_stone', [
        'ABA',
        'BSB',
        'ABA'
    ], {
        A: 'minecraft:amethyst_shard',
        B: 'tfc:metal/sheet/brass',
        S: 'ars_nouveau:source_gem'
    }).id('custom:waystones/warp_stone_ars')

    // Ruta 3: Occultism (Spirit Attuned Gem)
    event.shaped('waystones:warp_stone', [
        'ABA',
        'BOB',
        'ABA'
    ], {
        A: 'minecraft:amethyst_shard',
        B: 'tfc:metal/sheet/brass',
        O: 'occultism:spirit_attuned_gem'
    }).id('custom:waystones/warp_stone_occultism')

    // Waystone base con piedra y hierro forjado de TFC + Warp Stone
    event.shaped('waystones:waystone', [
        ' S ',
        'IWI',
        'SSS'
    ], {
        S: '#forge:stone',
        I: 'tfc:metal/sheet/wrought_iron',
        W: 'waystones:warp_stone'
    }).id('custom:waystones/waystone_tfc')

    // =========================================================================
    // 6. CORAIL TOMBSTONE <-> OCCULTISM (Magia funeraria desbloqueada por Occultism)
    // =========================================================================
    event.remove({ id: 'tombstone:ankh_of_prayer' })
    event.shaped('tombstone:ankh_of_prayer', [
        ' G ',
        'OAO',
        ' S '
    ], {
        G: 'occultism:spirit_attuned_gem',
        O: 'occultism:otherstone',
        A: 'occultism:otherworld_ashes',
        S: 'tfc:metal/rod/gold'
    }).id('custom:tombstone/ankh_of_prayer_occultism')

    event.remove({ id: 'tombstone:book_of_disenchantment' })
    event.shaped('tombstone:book_of_disenchantment', [
        ' A ',
        'GBG',
        ' O '
    ], {
        A: 'occultism:otherworld_ashes',
        G: 'occultism:spirit_attuned_gem',
        B: 'minecraft:book',
        O: 'occultism:otherstone'
    }).id('custom:tombstone/book_of_disenchantment_occultism')

    // =========================================================================
    // 7. RUTAS ARCANAS DE APOYO (Twilight Forest + Ingredientes Raros en TFC)
    // =========================================================================
    // Ruta mágica paralela a la espacial (Ad Astra) para abrir Twilight Forest con magia media/avanzada
    event.shaped('kubejs:magic_crystal', [
        'ASA',
        'DGO',
        'ABA'
    ], {
        A: 'minecraft:amethyst_shard',
        S: 'ars_nouveau:source_gem',
        D: 'botania:mana_diamond',
        G: '#tfc:gem_powders',
        O: 'occultism:spirit_attuned_gem',
        B: 'tfc:metal/sheet/brass'
    }).id('custom:magic/twilight_crystal_arcane_route')

    // Síntesis mágica justa de ingredientes raros vanilla (evita bloqueos si no aparecen mobs)
    event.custom({
        type: 'botania:mana_infusion',
        input: { item: 'minecraft:amethyst_shard' },
        output: { item: 'minecraft:ender_pearl' },
        mana: 12000
    }).id('custom:magic/mana_ender_pearl')

    event.shaped('minecraft:blaze_rod', [
        ' C ',
        'PBP',
        ' S '
    ], {
        C: 'ars_nouveau:source_gem',
        P: 'minecraft:blaze_powder',
        B: 'tfc:metal/rod/brass',
        S: 'tfc:powder/sulfur'
    }).id('custom:magic/synthesize_blaze_rod')

    event.shaped('2x minecraft:phantom_membrane', [
        ' F ',
        'LAL',
        ' F '
    ], {
        F: '#forge:feathers',
        L: '#forge:leather',
        A: 'occultism:otherworld_ashes'
    }).id('custom:magic/synthesize_phantom_membrane')

    event.shaped('2x minecraft:prismarine_shard', [
        ' L ',
        'AGA',
        ' L '
    ], {
        L: '#forge:gems/lapis',
        A: 'minecraft:amethyst_shard',
        G: 'minecraft:kelp'
    }).id('custom:magic/synthesize_prismarine_shard')

    event.shaped('2x minecraft:prismarine_crystals', [
        ' S ',
        'SGS',
        ' S '
    ], {
        S: 'minecraft:prismarine_shard',
        G: 'minecraft:glowstone_dust'
    }).id('custom:magic/synthesize_prismarine_crystals')
})
