// priority: 15
// Fase A QoL & Recipes:
// 1. Disables the hardened-stone clicking rock-smashing recipes from tfc_stone_tools (restoring classic 5x5 TFC knapping).
//    Plant fiber and plant armor recipes remain intact.
// 2. Adds a primitive crafting recipe for the TerraFirmaCraft Field Guide.

ServerEvents.recipes(event => {
    event.remove({ type: 'lychee:block_clicking', mod: 'tfc_stone_tools' })

    event.shapeless(
        Item.of('patchouli:guide_book', { 'patchouli:book': 'tfc:field_guide' }),
        [
            '#tfc:rock_knapping',
            '#forge:rods/wooden',
            ['tfc_stone_tools:plant_fiber', 'minecraft:paper', '#forge:string']
        ]
    ).id('custom:tfc/field_guide_primitive')

    // 3. Receta accesible en mesa de crafteo para kubejs:slot_pocket (complementa la de sewingkit)
    event.shaped('kubejs:slot_pocket', [
        'SLS',
        'LCL',
        'SRS'
    ], {
        L: '#forge:leather',
        S: '#forge:string',
        C: 'tfc:metal/sheet/copper',
        R: 'tfc:metal/rod/copper'
    }).id('custom:toolbelt/slot_pocket_leathercraft')
})
