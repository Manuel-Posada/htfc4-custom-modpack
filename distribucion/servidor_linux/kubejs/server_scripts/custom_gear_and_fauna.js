// priority: 20
// Meta 3.4 (Server) - Integracion de recetas y utilidad de fauna (Ice and Fire, Cataclysm, Alex's Mobs, Critters)

ServerEvents.recipes(event => {
    // Unificar ingredientes vanilla hacia tags TFC para garantizar 100% obtenibilidad
    var adventureMods = ['iceandfire', 'cataclysm', 'alexsmobs', 'crittersandcompanions']
    adventureMods.forEach(m => {
        event.replaceInput({ mod: m }, 'minecraft:iron_ingot', '#forge:ingots/wrought_iron')
        event.replaceInput({ mod: m }, 'minecraft:gold_ingot', '#forge:ingots/gold')
        event.replaceInput({ mod: m }, 'minecraft:copper_ingot', '#forge:ingots/copper')
        event.replaceInput({ mod: m }, 'minecraft:diamond', '#forge:gems/diamond')
        event.replaceInput({ mod: m }, 'minecraft:cobblestone', '#forge:cobblestone')
        event.replaceInput({ mod: m }, 'minecraft:stone', '#forge:stone')
        event.replaceInput({ mod: m }, 'minecraft:leather', '#forge:leather')
        event.replaceInput({ mod: m }, 'minecraft:glass', '#forge:glass')
    })

    // Convertir pieles de Alex's Mobs en pieles curtiembres utiles de TFC (utilidad real para la caza)
    event.shapeless('tfc:medium_raw_hide', ['alexsmobs:kangaroo_hide']).id('custom:fauna/kangaroo_hide_to_tfc')
    event.shapeless('tfc:large_raw_hide', ['alexsmobs:bear_fur']).id('custom:fauna/bear_fur_to_tfc')
    event.shapeless('tfc:large_raw_hide', ['alexsmobs:bison_fur']).id('custom:fauna/bison_fur_to_tfc')
    event.shapeless('tfc:small_raw_hide', ['alexsmobs:raccoon_tail', 'alexsmobs:raccoon_tail']).id('custom:fauna/raccoon_to_tfc_hide')

    // Plumas exoticas de Alex's Mobs convertibles en plumas para flechas TFC
    event.shapeless('2x minecraft:feather', ['alexsmobs:roadrunner_feather']).id('custom:fauna/roadrunner_feather')
    event.shapeless('2x minecraft:feather', ['alexsmobs:emu_feather']).id('custom:fauna/emu_feather')
})

ServerEvents.tags('item', event => {
    // Integrar plumas y carnes clave en tags compatibles con cocina/flechas TFC
    event.add('forge:feathers', [
        'alexsmobs:roadrunner_feather',
        'alexsmobs:emu_feather'
    ])
    event.add('forge:raw_meat', [
        'alexsmobs:kangaroo_meat',
        'alexsmobs:moose_ribs',
        'alexsmobs:raw_catfish',
        'alexsmobs:lobster_tail',
        'crittersandcompanions:koi_fish'
    ])
    event.add('tfc:foods/raw_meats', [
        'alexsmobs:kangaroo_meat',
        'alexsmobs:moose_ribs',
        'alexsmobs:raw_catfish',
        'alexsmobs:lobster_tail',
        'crittersandcompanions:koi_fish'
    ])
})
