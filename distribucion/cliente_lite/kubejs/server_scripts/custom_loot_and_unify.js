// priority: 5
// Fase C - Global LootJS & Recipe Cleanup:
// 1. Replaces vanilla metals, nuggets, blocks, ores, gems, armor, weapons, tools, food,
//    and Ice and Fire duplicate metals/armor in ALL chest loot tables with TFC & FirstAid equivalents.
// 2. Replaces common golden_apple / golden_carrot with FirstAid cures while preserving
//    enchanted_golden_apple as an ultra-rare endgame boss/structure drop only.
// 3. Blocks vanilla ore block drops in custom:deep_caves so TFC mineral progression stays intact.
// 4. Unifies lingering crafting recipes asking for vanilla copper/iron/gold/cobblestone/planks.

LootJS.modifiers(event => {
    var chestReplacements = [
        // Metals, blocks, nuggets, ores & gems
        ['minecraft:copper_ingot', 'tfc:metal/ingot/copper'],
        ['minecraft:copper_block', 'tfc:metal/double_ingot/copper'],
        ['minecraft:raw_copper', 'tfc:ore/small_native_copper'],
        ['minecraft:iron_ingot', 'tfc:metal/ingot/wrought_iron'],
        ['minecraft:iron_block', 'tfc:metal/double_ingot/wrought_iron'],
        ['minecraft:raw_iron', 'tfc:ore/small_hematite'],
        ['minecraft:iron_ore', 'tfc:ore/normal_hematite'],
        ['minecraft:iron_nugget', 'tfc:ore/small_hematite'],
        ['minecraft:gold_ingot', 'tfc:metal/ingot/gold'],
        ['minecraft:gold_block', 'tfc:metal/double_ingot/gold'],
        ['minecraft:raw_gold', 'tfc:ore/small_native_gold'],
        ['minecraft:gold_ore', 'tfc:ore/normal_native_gold'],
        ['minecraft:gold_nugget', 'tfc:ore/small_native_gold'],
        ['minecraft:coal', 'tfc:ore/bituminous_coal'],
        ['minecraft:charcoal', 'tfc:powder/charcoal'],
        ['minecraft:diamond', 'tfc:gem/diamond'],
        ['minecraft:emerald', 'tfc:gem/emerald'],
        ['minecraft:lapis_lazuli', 'tfc:gem/lapis_lazuli'],
        ['minecraft:netherite_scrap', 'tfc:metal/ingot/black_steel'],
        ['minecraft:netherite_ingot', 'tfc:metal/ingot/black_steel'],

        // Vanilla armor -> TFC tiered armor
        ['minecraft:chainmail_helmet', 'tfc:metal/helmet/copper'],
        ['minecraft:chainmail_chestplate', 'tfc:metal/chestplate/copper'],
        ['minecraft:chainmail_leggings', 'tfc:metal/greaves/copper'],
        ['minecraft:chainmail_boots', 'tfc:metal/boots/copper'],
        ['minecraft:iron_helmet', 'tfc:metal/helmet/wrought_iron'],
        ['minecraft:iron_chestplate', 'tfc:metal/chestplate/wrought_iron'],
        ['minecraft:iron_leggings', 'tfc:metal/greaves/wrought_iron'],
        ['minecraft:iron_boots', 'tfc:metal/boots/wrought_iron'],
        ['minecraft:golden_helmet', 'tfc:metal/helmet/bronze'],
        ['minecraft:golden_chestplate', 'tfc:metal/chestplate/bronze'],
        ['minecraft:golden_leggings', 'tfc:metal/greaves/bronze'],
        ['minecraft:golden_boots', 'tfc:metal/boots/bronze'],
        ['minecraft:diamond_helmet', 'tfc:metal/helmet/steel'],
        ['minecraft:diamond_chestplate', 'tfc:metal/chestplate/steel'],
        ['minecraft:diamond_leggings', 'tfc:metal/greaves/steel'],
        ['minecraft:diamond_boots', 'tfc:metal/boots/steel'],
        ['minecraft:netherite_helmet', 'tfc:metal/helmet/black_steel'],
        ['minecraft:netherite_chestplate', 'tfc:metal/chestplate/black_steel'],
        ['minecraft:netherite_leggings', 'tfc:metal/greaves/black_steel'],
        ['minecraft:netherite_boots', 'tfc:metal/boots/black_steel'],

        // Vanilla weapons & tools -> TFC tiered gear
        ['minecraft:stone_sword', 'tfc:stone/knife/igneous_intrusive'],
        ['minecraft:stone_axe', 'tfc:stone/axe/igneous_intrusive'],
        ['minecraft:stone_shovel', 'tfc:stone/shovel/igneous_intrusive'],
        ['minecraft:stone_hoe', 'tfc:stone/hoe/igneous_intrusive'],
        ['minecraft:iron_sword', 'tfc:metal/sword/wrought_iron'],
        ['minecraft:iron_pickaxe', 'tfc:metal/pickaxe/wrought_iron'],
        ['minecraft:iron_axe', 'tfc:metal/axe/wrought_iron'],
        ['minecraft:iron_shovel', 'tfc:metal/shovel/wrought_iron'],
        ['minecraft:iron_hoe', 'tfc:metal/hoe/wrought_iron'],
        ['minecraft:golden_sword', 'tfc:metal/sword/bronze'],
        ['minecraft:golden_pickaxe', 'tfc:metal/pickaxe/bronze'],
        ['minecraft:golden_axe', 'tfc:metal/axe/bronze'],
        ['minecraft:golden_shovel', 'tfc:metal/shovel/bronze'],
        ['minecraft:golden_hoe', 'tfc:metal/hoe/bronze'],
        ['minecraft:diamond_sword', 'tfc:metal/sword/steel'],
        ['minecraft:diamond_pickaxe', 'tfc:metal/pickaxe/steel'],
        ['minecraft:diamond_axe', 'tfc:metal/axe/steel'],
        ['minecraft:diamond_shovel', 'tfc:metal/shovel/steel'],
        ['minecraft:diamond_hoe', 'tfc:metal/hoe/steel'],
        ['minecraft:netherite_sword', 'tfc:metal/sword/black_steel'],
        ['minecraft:netherite_pickaxe', 'tfc:metal/pickaxe/black_steel'],
        ['minecraft:netherite_axe', 'tfc:metal/axe/black_steel'],
        ['minecraft:netherite_shovel', 'tfc:metal/shovel/black_steel'],
        ['minecraft:netherite_hoe', 'tfc:metal/hoe/black_steel'],

        // Vanilla foods -> TFC foods & realistic FirstAid cures
        ['minecraft:bread', 'tfc:food/wheat_bread'],
        ['minecraft:apple', 'tfc:food/red_apple'],
        ['minecraft:carrot', 'tfc:food/carrot'],
        ['minecraft:potato', 'tfc:food/potato'],
        ['minecraft:baked_potato', 'tfc:food/potato'],
        ['minecraft:wheat', 'tfc:food/wheat'],
        ['minecraft:beetroot', 'tfc:food/beet'],
        ['minecraft:pumpkin_pie', 'tfc:food/pumpkin_chunks'],
        ['minecraft:mushroom_stew', 'tfc:food/oat_bread'],
        ['minecraft:beef', 'tfc:food/beef'],
        ['minecraft:cooked_beef', 'tfc:food/cooked_beef'],
        ['minecraft:porkchop', 'tfc:food/pork'],
        ['minecraft:cooked_porkchop', 'tfc:food/cooked_pork'],
        ['minecraft:mutton', 'tfc:food/mutton'],
        ['minecraft:cooked_mutton', 'tfc:food/cooked_mutton'],
        ['minecraft:chicken', 'tfc:food/chicken'],
        ['minecraft:cooked_chicken', 'tfc:food/cooked_chicken'],
        ['minecraft:cod', 'tfc:food/cod'],
        ['minecraft:cooked_cod', 'tfc:food/cooked_cod'],
        ['minecraft:salmon', 'tfc:food/salmon'],
        ['minecraft:cooked_salmon', 'tfc:food/cooked_salmon'],
        ['minecraft:golden_apple', 'firstaid:bandage'],
        ['minecraft:golden_carrot', 'firstaid:plaster'],

        // Ice and Fire duplicate metals, gems & armor -> TFC equivalents
        ['iceandfire:silver_ingot', 'tfc:metal/ingot/silver'],
        ['iceandfire:silver_nugget', 'tfc:ore/small_native_silver'],
        ['iceandfire:silver_ore', 'tfc:ore/normal_native_silver'],
        ['iceandfire:copper_nugget', 'tfc:ore/small_native_copper'],
        ['iceandfire:sapphire_gem', 'tfc:gem/sapphire'],
        ['iceandfire:copper_sword', 'tfc:metal/sword/copper'],
        ['iceandfire:silver_sword', 'tfc:metal/sword/wrought_iron'],
        ['iceandfire:armor_copper_metal_helmet', 'tfc:metal/helmet/copper'],
        ['iceandfire:armor_copper_metal_chestplate', 'tfc:metal/chestplate/copper'],
        ['iceandfire:armor_copper_metal_leggings', 'tfc:metal/greaves/copper'],
        ['iceandfire:armor_copper_metal_boots', 'tfc:metal/boots/copper'],
        ['iceandfire:armor_silver_metal_helmet', 'tfc:metal/helmet/wrought_iron'],
        ['iceandfire:armor_silver_metal_chestplate', 'tfc:metal/chestplate/wrought_iron'],
        ['iceandfire:armor_silver_metal_leggings', 'tfc:metal/greaves/wrought_iron'],
        ['iceandfire:armor_silver_metal_boots', 'tfc:metal/boots/wrought_iron']
    ]

    var chestModifier = event.addLootTypeModifier(LootType.CHEST)
    chestReplacements.forEach(pair => {
        chestModifier.replaceLoot(pair[0], pair[1], true)
    })

    // Keep enchanted_golden_apple strictly as a very rare boss/endgame loot item:
    // replace it with morphine in common/overworld chests, and thin it to 15% in endgame chests.
    var commonChestRegexes = [
        /^minecraft:chests\//,
        /^artifacts:/,
        /^dungeons_arise:/,
        /^betterdeserttemples:/,
        /^twilightforest:/
    ]
    commonChestRegexes.forEach(rx => {
        event.addLootTableModifier(rx)
            .replaceLoot('minecraft:enchanted_golden_apple', 'firstaid:morphine', true)
    })

    var endgameChestRegexes = [
        /^cataclysm:/,
        /^iceandfire:chest\//,
        /^alexscaves:chests\//
    ]
    endgameChestRegexes.forEach(rx => {
        event.addLootTableModifier(rx)
            .matchLoot('minecraft:enchanted_golden_apple')
            .randomChance(0.85)
            .removeLoot('minecraft:enchanted_golden_apple')
    })

    var vanillaOres = [
        'minecraft:iron_ore', 'minecraft:deepslate_iron_ore',
        'minecraft:copper_ore', 'minecraft:deepslate_copper_ore',
        'minecraft:gold_ore', 'minecraft:deepslate_gold_ore',
        'minecraft:coal_ore', 'minecraft:deepslate_coal_ore',
        'minecraft:diamond_ore', 'minecraft:deepslate_diamond_ore',
        'minecraft:redstone_ore', 'minecraft:deepslate_redstone_ore',
        'minecraft:lapis_ore', 'minecraft:deepslate_lapis_ore',
        'minecraft:emerald_ore', 'minecraft:deepslate_emerald_ore'
    ]
    vanillaOres.forEach(oreId => {
        event.addBlockLootModifier(oreId)
            .anyDimension('custom:deep_caves')
            .removeLoot(Ingredient.all)
            .addLoot('minecraft:cobblestone')
    })
})

ServerEvents.recipes(event => {
    event.replaceInput({ type: 'minecraft:crafting_shaped' }, 'minecraft:copper_ingot', '#forge:ingots/copper')
    event.replaceInput({ type: 'minecraft:crafting_shapeless' }, 'minecraft:copper_ingot', '#forge:ingots/copper')

    var compatMods = [
        'recruits', 'workers', 'mca', 'artifacts', 'relics',
        'alexscaves', 'alexsmobs', 'cataclysm', 'iceandfire',
        'crittersandcompanions', 'starbunclemania', 'waystones',
        'botania', 'mythicbotany', 'botanicalmachinery',
        'ars_nouveau', 'ars_elemental', 'ars_additions', 'not_enough_glyphs', 'occultism'
    ]
    compatMods.forEach(m => {
        event.replaceInput({ mod: m }, 'minecraft:iron_ingot', '#forge:ingots/wrought_iron')
        event.replaceInput({ mod: m }, 'minecraft:gold_ingot', '#forge:ingots/gold')
        event.replaceInput({ mod: m }, 'minecraft:copper_ingot', '#forge:ingots/copper')
        event.replaceInput({ mod: m }, 'minecraft:diamond', '#forge:gems/diamond')
        event.replaceInput({ mod: m }, 'minecraft:emerald', '#forge:gems/emerald')
        event.replaceInput({ mod: m }, 'minecraft:cobblestone', '#forge:cobblestone')
        event.replaceInput({ mod: m }, 'minecraft:stone', '#tfc:rock/raw')
        event.replaceInput({ mod: m }, 'minecraft:chest', '#forge:chests/wooden')
        event.replaceInput({ mod: m }, 'minecraft:oak_planks', '#minecraft:planks')
        event.replaceInput({ mod: m }, 'minecraft:spruce_planks', '#minecraft:planks')
        event.replaceInput({ mod: m }, 'minecraft:leather', '#forge:leather')
        event.replaceInput({ mod: m }, 'minecraft:feather', '#forge:feathers')
        event.replaceInput({ mod: m }, 'minecraft:bookshelf', '#forge:bookshelves')
    })
})
