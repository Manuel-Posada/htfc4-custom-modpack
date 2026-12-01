// priority: 20
// Meta 3.2 - Integracion de Alex's Caves + CBC Nuclear para HardRock TerraFirmaCraft 4 (1.20.1)
// 1. Bloquea atajos de fundicion vanilla en menas de Alex's Caves y las integra a la metalurgia TFC
// 2. Unifica entradas vanilla en recetas de Alex's Caves hacia tags TFC (cero items inobtenibles)
// 3. Hace la Bomba Nuclear y el Proyectil Nuclear de Create Big Cannons verdaderamente Endgame

ServerEvents.recipes(event => {
    // 1. Eliminar fundicion directa vanilla que rompe la edad de hierro/carbon de TFC
    var bypassRecipes = [
        'alexscaves:furnace/iron_from_galena_ore_blasting',
        'alexscaves:furnace/iron_from_galena_ore_smelting',
        'alexscaves:furnace/iron_nugget_from_packed_galena_blasting',
        'alexscaves:furnace/iron_nugget_from_packed_galena_smelting',
        'alexscaves:furnace/coal_from_coprolith_ore_blasting',
        'alexscaves:furnace/coal_from_coprolith_ore_smelting'
    ]
    bypassRecipes.forEach(id => event.remove({ id: id }))

    // Convertir Galena Iron Ore y Coprolith Coal Ore en menas reales de TFC via Create Crushing / Milling
    event.recipes.create.crushing(
        ['tfc:ore/normal_hematite', Item.of('tfc:ore/small_hematite').withChance(0.5)],
        'alexscaves:galena_iron_ore'
    ).id('custom:alexscaves/crush_galena_iron_to_tfc')

    event.recipes.create.crushing(
        ['tfc:ore/bituminous_coal', Item.of('tfc:ore/bituminous_coal').withChance(0.35)],
        'alexscaves:coprolith_coal_ore'
    ).id('custom:alexscaves/crush_coprolith_coal_to_tfc')

    // 2. Reemplazar ingredientes vanilla por tags compatibles con TFC dentro de Alex's Caves
    event.replaceInput({ mod: 'alexscaves' }, 'minecraft:iron_ingot', '#forge:ingots/wrought_iron')
    event.replaceInput({ mod: 'alexscaves' }, 'minecraft:copper_ingot', '#forge:ingots/copper')
    event.replaceInput({ mod: 'alexscaves' }, 'minecraft:gold_ingot', '#forge:ingots/gold')
    event.replaceInput({ mod: 'alexscaves' }, 'minecraft:diamond', '#forge:gems/diamond')
    event.replaceInput({ mod: 'alexscaves' }, 'minecraft:coal', '#minecraft:coals')
    event.replaceInput({ mod: 'alexscaves' }, 'minecraft:cobblestone', '#forge:cobblestone')
    event.replaceInput({ mod: 'alexscaves' }, 'minecraft:stone', '#forge:stone')
    event.replaceInput({ mod: 'alexscaves' }, 'minecraft:glass', '#forge:glass')
    event.replaceInput({ mod: 'alexscaves' }, 'minecraft:leather', '#forge:leather')

    // 3. Rebalanceo Endgame de la Bomba Nuclear (Alex's Caves - Acero + IE + Create, sin exigir Acero Rojo)
    event.remove({ id: 'alexscaves:nuclear_bomb' })
    event.shaped('alexscaves:nuclear_bomb', [
        'BUB',
        'EFE',
        'BPB'
    ], {
        B: 'tfc:metal/double_sheet/steel',
        U: 'alexscaves:uranium_rod',
        E: 'immersiveengineering:component_electronic_adv',
        F: 'alexscaves:fissile_core',
        P: 'create:precision_mechanism'
    }).id('custom:alexscaves/nuclear_bomb_endgame')

    // Proyectil Nuclear Endgame para Create Big Cannons (cbc_nukes port Create 6 + CBC 5.9.1)
    event.remove({ output: 'cbc_nukes:nuke_shell' })
    event.shaped('cbc_nukes:nuke_shell', [
        ' R ',
        'BHB',
        'UNU'
    ], {
        R: 'tfc:metal/double_sheet/red_steel',
        B: 'tfc:metal/double_sheet/black_steel',
        H: 'createbigcannons:he_shell',
        U: 'alexscaves:uranium_rod',
        N: 'alexscaves:nuclear_bomb'
    }).id('custom:alexscaves/cbc_nuke_shell_endgame')
})
