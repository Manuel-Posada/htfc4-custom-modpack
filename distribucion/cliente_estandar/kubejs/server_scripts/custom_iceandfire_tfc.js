// priority: 18
// Fase D - Compatibilidad Total Ice and Fire + TerraFirmaCraft (inspirada en IaFTFC Nivel A + Nivel B)
// Regla Rhino: usar siempre var (nunca const dentro de bloques) y UTF-8 puro sin BOM.

ServerEvents.tags('item', event => {
    // Habilitar knapping con click derecho para huesos y escamas de dragon y serpiente marina
    event.add('tfc:any_knapping', [
        'iceandfire:dragonbone',
        '#iceandfire:scales/dragon',
        '#iceandfire:scales/sea_serpent'
    ])

    // Permitir alimentar y criar dragones (y craftear dragon_meal) con carnes de TFC
    event.add('iceandfire:dragon_food_meat', [
        '#tfc:foods/raw_meats',
        '#tfc:foods/meats'
    ])
})

ServerEvents.recipes(event => {
    var dragonColors = [
        'red', 'green', 'bronze', 'gray',
        'blue', 'white', 'sapphire', 'silver',
        'electric', 'amythest', 'copper', 'black'
    ]
    var elements = ['fire', 'ice', 'lightning']
    var armorParts = ['helmet', 'chestplate', 'leggings', 'boots']
    var boneTools = ['dragon_flute', 'dragonbone_sword', 'dragonbone_pickaxe', 'dragonbone_axe', 'dragonbone_shovel', 'dragonbone_hoe']
    var dragonSteelParts = ['sword', 'pickaxe', 'axe', 'shovel', 'hoe', 'helmet', 'chestplate', 'leggings', 'boots']

    // 1. Eliminar recetas vanilla 3x3 de armaduras de escamas (ahora solo por Knapping TFC)
    dragonColors.forEach(c => {
        armorParts.forEach(part => {
            event.remove({ id: 'iceandfire:armor_' + c + '_' + part })
        })
    })
    var seaSerpentColors = ['blue', 'bronze', 'deepblue', 'green', 'purple', 'red', 'teal']
    seaSerpentColors.forEach(c => {
        armorParts.forEach(part => {
            event.remove({ id: 'iceandfire:tide_' + c + '_' + part })
        })
    })

    // 2. Eliminar recetas vanilla de herramientas/flauta de hueso de dragon (ahora solo por Knapping TFC)
    boneTools.forEach(id => {
        event.remove({ id: 'iceandfire:' + id })
    })

    // 3. Eliminar recetas vanilla de equipo Dragonsteel (ahora solo por Yunque TFC Tier 6)
    elements.forEach(elem => {
        dragonSteelParts.forEach(part => {
            event.remove({ id: 'iceandfire:dragonsteel_' + elem + '_' + part })
        })
    })

    // 4. Purgar duplicados redundantes de cobre, plata y zafiro de Ice and Fire
    var duplicateIds = [
        'iceandfire:copper_sword', 'iceandfire:copper_pickaxe', 'iceandfire:copper_axe', 'iceandfire:copper_shovel', 'iceandfire:copper_hoe',
        'iceandfire:silver_sword', 'iceandfire:silver_pickaxe', 'iceandfire:silver_axe', 'iceandfire:silver_shovel', 'iceandfire:silver_hoe',
        'iceandfire:copper_ingot_to_nuggets', 'iceandfire:copper_nuggets_to_ingot',
        'iceandfire:silver_ingot_to_nugget', 'iceandfire:silver_nugget_to_ingot',
        'iceandfire:silver_block_to_silver_ingot', 'iceandfire:silver_ingot_to_silver_block',
        'iceandfire:raw_silver_block_to_raw_silver', 'iceandfire:raw_silver_to_raw_silver_block',
        'iceandfire:sapphire_block_to_sapphire_gem', 'iceandfire:sapphire_gem_to_sapphire_block',
        'iceandfire:furnace/silver_ingot', 'iceandfire:furnace/silver_ingot_blasting',
        'iceandfire:furnace/deepslate_silver_ingot', 'iceandfire:furnace/deepslate_silver_ingot_blasting',
        'iceandfire:furnace/silver_nugget', 'iceandfire:furnace/silver_nugget_blasting',
        'iceandfire:furnace/copper_nugget', 'iceandfire:furnace/copper_nugget_blasting',
        'iceandfire:furnace/sapphire', 'iceandfire:furnace/sapphire_blasting'
    ]
    duplicateIds.forEach(rid => event.remove({ id: rid }))
    var metalDupMats = ['copper_metal', 'silver_metal']
    metalDupMats.forEach(mat => {
        armorParts.forEach(part => {
            event.remove({ id: 'iceandfire:armor_' + mat + '_' + part })
        })
    })

    // 5. Adaptar Stews de cria, ladrillos de Dragon Forge y recipientes TFC
    var stews = ['fire_stew', 'frost_stew', 'lightning_stew']
    stews.forEach(stew => {
        event.replaceInput({ id: 'iceandfire:' + stew }, 'minecraft:bowl', '#tfc:bowls')
    })
    elements.forEach(elem => {
        event.replaceInput({ id: 'iceandfire:dragonforge_' + elem + '_brick' }, 'minecraft:stone_bricks', '#forge:stone_bricks')
    })

    // 6. Adaptar armaduras de montura de dragon a dobles laminas TFC (100% obtenibles)
    var dragonArmorTfcSheets = {
        copper: 'tfc:metal/double_sheet/copper',
        iron: 'tfc:metal/double_sheet/wrought_iron',
        gold: 'tfc:metal/double_sheet/gold',
        silver: 'tfc:metal/double_sheet/silver',
        diamond: 'tfc:metal/double_sheet/black_steel'
    }
    var mountParts = ['head', 'neck', 'body', 'tail']
    Object.keys(dragonArmorTfcSheets).forEach(mat => {
        var sheet = dragonArmorTfcSheets[mat]
        mountParts.forEach(part => {
            event.remove({ id: 'iceandfire:dragonarmor_' + mat + '_' + part })
        })
        event.shaped('iceandfire:dragonarmor_' + mat + '_head', ['  S', ' SS', 'SSS'], { S: sheet }).id('custom:iaf/dragonarmor_' + mat + '_head')
        event.shaped('iceandfire:dragonarmor_' + mat + '_neck', ['SSS', ' SS', '   '], { S: sheet }).id('custom:iaf/dragonarmor_' + mat + '_neck')
        event.shaped('iceandfire:dragonarmor_' + mat + '_body', ['SSS', 'SSS', 'S S'], { S: sheet }).id('custom:iaf/dragonarmor_' + mat + '_body')
        event.shaped('iceandfire:dragonarmor_' + mat + '_tail', ['  S', 'SS ', '   '], { S: sheet }).id('custom:iaf/dragonarmor_' + mat + '_tail')
    })

    // 7. Receta TFC de Netherrack para poder mantener fuego eterno e incubar huevos de fuego
    event.shaped('2x minecraft:netherrack', [
        'RS',
        'CR'
    ], {
        R: '#tfc:igneous_extrusive_rock',
        S: 'tfc:powder/sulfur',
        C: '#minecraft:coals'
    }).id('custom:iaf/tfc_netherrack_for_incubation')

    // 7b. P4 - Espadas elementales de hueso de dragon en Tier 5 TFC y armaduras secundarias
    elements.forEach(elem => {
        event.remove({ id: 'iceandfire:dragonbone_sword_' + elem })
        event.shaped('iceandfire:dragonbone_sword_' + elem, [
            ' B ',
            'FSR',
            ' B '
        ], {
            B: 'iceandfire:' + elem + '_dragon_blood',
            F: 'tfc:powder/flux',
            S: 'iceandfire:dragonbone_sword',
            R: 'tfc:metal/rod/black_steel'
        }).id('custom:iaf/dragonbone_sword_' + elem)
    })

    armorParts.forEach(part => {
        event.replaceInput({ id: 'iceandfire:sheep_' + part }, 'minecraft:white_wool', 'tfc:wool_cloth')
    })

    event.replaceInput({ id: 'iceandfire:hippogryph_sword' }, '#forge:ingots/iron', '#forge:ingots/wrought_iron')
    var hippoSheets = {
        iron: 'tfc:metal/double_sheet/wrought_iron',
        gold: 'tfc:metal/double_sheet/gold',
        diamond: 'tfc:metal/double_sheet/black_steel'
    }
    Object.keys(hippoSheets).forEach(mat => {
        event.remove({ id: 'iceandfire:' + mat + '_hippogryph_armor' })
        event.shaped('iceandfire:' + mat + '_hippogryph_armor', [
            'F F',
            'SLS',
            ' S '
        ], {
            F: '#forge:feathers',
            L: 'minecraft:leather',
            S: hippoSheets[mat]
        }).id('custom:iaf/' + mat + '_hippogryph_armor')
    })
    event.replaceInput({ id: 'iceandfire:tide_trident' }, 'minecraft:diamond', '#forge:gems/diamond')

})

// 8. Respaldo funcional para incubacion de huevos en TFC (Fuego / Hielo / Rayo)
BlockEvents.rightClicked(event => {
    try {
        var player = event.player
        if (!player) return
        var item = event.item
        if (!item || !item.id.startsWith('iceandfire:dragonegg_')) return

        var eggColor = item.id.replace('iceandfire:dragonegg_', '')
        var iceColors = ['blue', 'white', 'sapphire', 'silver']
        var lightningColors = ['electric', 'amythest', 'copper', 'black']

        if (iceColors.indexOf(eggColor) !== -1) {
            player.statusMessage = Text.aqua('Ice Dragon Egg: submerge it in TFC fresh water to freeze and hatch.')
        } else if (lightningColors.indexOf(eggColor) !== -1) {
            player.statusMessage = Text.lightPurple('Lightning Dragon Egg: leave it under open sky during rain or storm to hatch.')
        } else {
            var blockId = event.block.id
            if (blockId === 'tfc:firepit' || blockId === 'tfc:charcoal_forge') {
                var isLit = String(event.block.properties.get('lit')) === 'true'
                if (isLit && event.block.up && event.block.up.id === 'minecraft:air') {
                    event.block.up.set('minecraft:fire')
                }
            }
            player.statusMessage = Text.gold('Fire Dragon Egg: place inside active fire (lit firepit or burning netherrack) to hatch.')
        }
    } catch (e) {}
})

// 9. Requisito de cuchillo de Hierro Forjado o superior para abrir tallado draconico
function isWroughtIronOrHigherKnifeStack(st) {
    if (!st || st.isEmpty()) return false
    var allowedExact = [
        'tfc:metal/knife/wrought_iron',
        'tfc:metal/knife/steel',
        'tfc:metal/knife/black_steel',
        'tfc:metal/knife/blue_steel',
        'tfc:metal/knife/red_steel',
        'farmersdelight:iron_knife',
        'farmersdelight:diamond_knife',
        'farmersdelight:netherite_knife'
    ]
    var id = String(st.id)
    if (allowedExact.indexOf(id) !== -1) return true
    if (id.indexOf('knife') !== -1 && (
        id.indexOf('wrought_iron') !== -1 ||
        id.indexOf('steel') !== -1 ||
        id.indexOf('diamond') !== -1 ||
        id.indexOf('netherite') !== -1 ||
        id.indexOf('dragonbone') !== -1 ||
        id.indexOf('dragonsteel') !== -1
    )) {
        return true
    }
    return false
}

function hasWroughtIronOrHigherKnife(player) {
    if (isWroughtIronOrHigherKnifeStack(player.offHandItem)) return true
    var inv = player.inventory
    var size = inv.containerSize
    for (var i = 0; i < size; i++) {
        if (isWroughtIronOrHigherKnifeStack(inv.getItem(i))) return true
    }
    return false
}

PlayerEvents.inventoryOpened(event => {
    try {
        var container = event.getInventoryContainer()
        if (!container || !/KnappingContainer/.test(String(container))) return

        var player = event.player
        if (!player) return

        var kType = ''
        try {
            var kt = container.getKnappingType()
            if (kt && kt.getId) kType = String(kt.getId())
        } catch (e1) {}

        var origId = ''
        try {
            var orig = container.getOriginalStack()
            if (orig && !orig.isEmpty()) origId = String(orig.id)
        } catch (e2) {}
        if (!origId) {
            if (player.mainHandItem && !player.mainHandItem.isEmpty()) origId = String(player.mainHandItem.id)
            else if (player.offHandItem && !player.offHandItem.isEmpty()) origId = String(player.offHandItem.id)
        }

        var isDragonKnapping = (
            kType === 'tfc:dragon_bone' ||
            kType === 'tfc:dragon_scale' ||
            kType === 'tfc:sea_serpent_scale' ||
            origId === 'iceandfire:dragonbone' ||
            origId.indexOf('iceandfire:dragonscales_') === 0 ||
            origId.indexOf('iceandfire:sea_serpent_scales_') === 0
        )
        if (!isDragonKnapping) return

        if (!hasWroughtIronOrHigherKnife(player)) {
            player.statusMessage = Text.translatable('kubejs.iaftfc.need_iron_knife').red()
            player.closeMenu()
        }
    } catch (e) {}
})
