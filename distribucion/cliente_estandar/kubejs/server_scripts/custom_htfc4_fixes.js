// priority: 18
// Parches comunitarios HTFC4 (fixes de Discord #htfc4-bugs, #htfc4-feedback y ports de 0.7.0)
// Regla Rhino: usar siempre var (nunca const/let) y UTF-8 puro sin BOM.

// 1. Evitar crash instantaneo del cliente al colocar flores de TFC en Vinery Large Flower Pot
BlockEvents.rightClicked('vinery:flower_pot_big', event => {
    var stack = event.item
    if (!stack || stack.isEmpty()) return
    var id = stack.id.toString()
    if (id.startsWith('tfc:plant/') || id.startsWith('tfc:') || stack.hasTag('minecraft:flowers')) {
        event.cancel()
        if (!event.level.isClientSide() && event.player) {
            event.player.setStatusMessage(Text.red('TFC flowers cannot be placed in Large Flower Pots (crash fix).'))
        }
    }
})

ServerEvents.recipes(event => {
    // 2. Fix multiplicacion infinita de carbon (coal -> crushing >1.0 dust -> enrich)
    event.remove({ type: 'create:crushing', input: 'minecraft:coal' })
    event.custom({
        type: 'create:crushing',
        ingredients: [{ item: 'minecraft:coal' }],
        results: [{ item: 'mekanism:dust_coal', count: 1 }],
        processingTime: 250
    }).id('custom:htfc4_fixes/coal_crushing_no_dupe')

    // 3. Fix compresion de carbon a diamante en Pressure Chamber (sin requerir coal_block Huge)
    event.custom({
        type: 'pneumaticcraft:pressure_chamber',
        inputs: [
            { type: 'pneumaticcraft:stacked_item', item: 'minecraft:coal', count: 32 }
        ],
        pressure: 4.0,
        results: [
            { item: 'tfc:gem/diamond', count: 1 }
        ]
    }).id('custom:htfc4_fixes/coal_to_diamond_pressure_chamber')

    // 4. Port 0.7.0: Molienda de pedernal (flint -> black sand + flux)
    event.custom({
        type: 'create:milling',
        ingredients: [{ item: 'minecraft:flint' }],
        results: [
            { item: 'tfc:sand/black', count: 1 },
            { item: 'tfc:powder/flux', count: 1, chance: 0.35 }
        ],
        processingTime: 200
    }).id('custom:htfc4_fixes/flint_milling')

    // 5. Feedback comunidad: Molienda de granos TFC en Create Millstone -> harina TFC
    var grains = ['wheat', 'barley', 'oat', 'rye', 'maize', 'rice']
    for (var g = 0; g < grains.length; g++) {
        var grain = grains[g]
        event.custom({
            type: 'create:milling',
            ingredients: [{ item: 'tfc:food/' + grain + '_grain' }],
            results: [{ item: 'tfc:food/' + grain + '_flour', count: 1 }],
            processingTime: 180
        }).id('custom:htfc4_fixes/mill_' + grain + '_grain')
    }

    // 6. Feedback comunidad: Album de fotos (Exposure) accesible sin phantom membrane de endgame
    event.remove({ output: 'exposure:album' })
    event.shaped('exposure:album', [
        'PPP',
        'LBL',
        'PPP'
    ], {
        P: 'minecraft:paper',
        L: '#forge:leather',
        B: 'minecraft:book'
    }).id('custom:htfc4_fixes/exposure_album_accessible')
})
