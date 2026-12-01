// priority: 5
// Global LootJS & Recipe Cleanup:
// 1. Replaces vanilla copper/iron/gold ingots, nuggets, ores, tools, weapons, and foods in ALL chest loot tables with TFC equivalents.
// 2. Blocks vanilla iron/gold/copper/coal/diamond/redstone/lapis/emerald ore block drops in custom:deep_caves so TFC mineral progression stays intact.
// 3. Unifies any lingering crafting recipes asking for vanilla copper/iron/gold/cobblestone/planks.

LootJS.modifiers(event => {
    event.addLootTypeModifier(LootType.CHEST)
        .replaceLoot('minecraft:copper_ingot', 'tfc:metal/ingot/copper', true)
        .replaceLoot('minecraft:raw_copper', 'tfc:ore/small_native_copper', true)
        .replaceLoot('minecraft:iron_ingot', 'tfc:metal/ingot/wrought_iron', true)
        .replaceLoot('minecraft:raw_iron', 'tfc:ore/small_hematite', true)
        .replaceLoot('minecraft:iron_ore', 'tfc:ore/normal_hematite', true)
        .replaceLoot('minecraft:iron_nugget', 'tfc:metal/ingot/cast_iron', true)
        .replaceLoot('minecraft:gold_ingot', 'tfc:metal/ingot/gold', true)
        .replaceLoot('minecraft:raw_gold', 'tfc:ore/small_native_gold', true)
        .replaceLoot('minecraft:gold_ore', 'tfc:ore/normal_native_gold', true)
        .replaceLoot('minecraft:gold_nugget', 'tfc:ore/small_native_gold', true)
        .replaceLoot('minecraft:coal', 'tfc:ore/bituminous_coal', true)
        .replaceLoot('minecraft:charcoal', 'tfc:powder/charcoal', true)
        .replaceLoot('minecraft:diamond', 'tfc:gem/diamond', true)
        .replaceLoot('minecraft:emerald', 'tfc:gem/emerald', true)
        .replaceLoot('minecraft:iron_pickaxe', 'tfc:metal/pickaxe/wrought_iron', true)
        .replaceLoot('minecraft:iron_sword', 'tfc:metal/sword/wrought_iron', true)
        .replaceLoot('minecraft:diamond_pickaxe', 'tfc:metal/pickaxe/steel', true)
        .replaceLoot('minecraft:diamond_sword', 'tfc:metal/sword/steel', true)
        .replaceLoot('minecraft:bread', 'tfc:food/wheat_bread', true)
        .replaceLoot('minecraft:apple', 'tfc:food/red_apple', true)
        .replaceLoot('minecraft:carrot', 'tfc:food/carrot', true)
        .replaceLoot('minecraft:potato', 'tfc:food/potato', true)
        .replaceLoot('minecraft:wheat', 'tfc:food/wheat', true)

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
        'tombstone', 'botania', 'mythicbotany', 'botanicalmachinery',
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
