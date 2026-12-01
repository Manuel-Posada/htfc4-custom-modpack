// priority: 16
// P3 - Recetas TFC para MCA Reborn, WorkersTFC/Recruits, Relics y Cataclysm (100% realizables)
// Regla Rhino: usar siempre var (nunca const/let) y UTF-8 puro sin BOM.

ServerEvents.recipes(event => {
    // 1. Adaptacion MCA Reborn a metales y tags de TerraFirmaCraft
    event.replaceInput({ mod: 'mca' }, 'minecraft:gold_ingot', '#forge:ingots/gold')
    event.replaceInput({ mod: 'mca' }, 'minecraft:iron_ingot', '#forge:ingots/wrought_iron')
    event.replaceInput({ mod: 'mca' }, 'minecraft:gold_block', '#forge:storage_blocks/gold')
    event.replaceInput({ mod: 'mca' }, 'minecraft:poppy', '#minecraft:small_flowers')
    event.replaceInput({ mod: 'mca' }, 'minecraft:oak_sapling', '#minecraft:saplings')
    event.replaceInput({ mod: 'mca' }, 'minecraft:cobblestone', '#forge:cobblestone')

    // Conversion bidireccional 1:1 de Oro Rosa entre TFC y MCA
    event.shapeless('mca:rose_gold_ingot', ['tfc:metal/ingot/rose_gold']).id('custom:mca/tfc_to_mca_rose_gold')
    event.shapeless('tfc:metal/ingot/rose_gold', ['mca:rose_gold_ingot']).id('custom:mca/mca_to_tfc_rose_gold')

    // 2. WorkersTFC / Recruits: aceptar escudos TFC en lugar de escudo vanilla
    event.replaceInput({ mod: 'workerstfc' }, 'minecraft:shield', '#tfc:shields')

    // 3. Relics: receta TFC para Researching Table
    // relics:researching_table removed in Relics 0.8.0.13 (research via Shift in inventory)

    // 4. Cataclysm: Mech Eye con Hierro Forjado TFC
    event.replaceInput({ id: 'cataclysm:mech_eye' }, 'minecraft:iron_ingot', '#forge:ingots/wrought_iron')

    // 5. P8 - Eliminar canon duplicado vanilla de alekiships (firmaciv:cannon es la version TFC)
    event.remove({ id: 'alekiships:crafting/cannon' })
    event.remove({ output: 'alekiships:cannon' })
})
