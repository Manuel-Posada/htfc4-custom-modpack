// priority: 10
// P2 - Tooltips y pistas JEI para tallado draconico con requisito de cuchillo Hierro Forjado+
// Regla Rhino: usar siempre var (nunca const/let) y UTF-8 puro sin BOM.

var iafDragonColors = [
    'red', 'green', 'bronze', 'gray',
    'blue', 'white', 'sapphire', 'silver',
    'electric', 'amythest', 'copper', 'black'
]
var iafArmorParts = ['helmet', 'chestplate', 'leggings', 'boots']

var iafSerpentColors = ['blue', 'bronze', 'deepblue', 'green', 'purple', 'red', 'teal']
var iafSerpentScales = []
var iafSerpentArmors = []
for (var scIdx = 0; scIdx < iafSerpentColors.length; scIdx++) {
    var scol = iafSerpentColors[scIdx]
    iafSerpentScales.push('iceandfire:sea_serpent_scales_' + scol)
    for (var spIdx = 0; spIdx < iafArmorParts.length; spIdx++) {
        iafSerpentArmors.push('iceandfire:tide_' + scol + '_' + iafArmorParts[spIdx])
    }
}

var iafDragonScales = []
var iafDragonScaleArmors = []
for (var cIdx = 0; cIdx < iafDragonColors.length; cIdx++) {
    var col = iafDragonColors[cIdx]
    iafDragonScales.push('iceandfire:dragonscales_' + col)
    for (var pIdx = 0; pIdx < iafArmorParts.length; pIdx++) {
        iafDragonScaleArmors.push('iceandfire:armor_' + col + '_' + iafArmorParts[pIdx])
    }
}

var iafDragonBoneTools = [
    'iceandfire:dragon_flute',
    'iceandfire:dragonbone_sword',
    'iceandfire:dragonbone_pickaxe',
    'iceandfire:dragonbone_axe',
    'iceandfire:dragonbone_shovel',
    'iceandfire:dragonbone_hoe'
]

var iafValidKnives = [
    'tfc:metal/knife/wrought_iron',
    'tfc:metal/knife/steel',
    'tfc:metal/knife/black_steel',
    'tfc:metal/knife/blue_steel',
    'tfc:metal/knife/red_steel',
    'farmersdelight:iron_knife',
    'farmersdelight:diamond_knife',
    'farmersdelight:netherite_knife'
]

ItemEvents.tooltip(event => {
    event.addAdvanced('iceandfire:dragonbone', (item, advanced, text) => {
        text.add(1, Text.translatable('kubejs.iaftfc.tooltip.bone_knap').gold())
    })

    for (var sIdx = 0; sIdx < iafDragonScales.length; sIdx++) {
        event.addAdvanced(iafDragonScales[sIdx], (item, advanced, text) => {
            text.add(1, Text.translatable('kubejs.iaftfc.tooltip.scale_knap').gold())
        })
    }

    for (var ssIdx = 0; ssIdx < iafSerpentScales.length; ssIdx++) {
        event.addAdvanced(iafSerpentScales[ssIdx], (item, advanced, text) => {
            text.add(1, Text.translatable('kubejs.iaftfc.tooltip.serpent_knap').aqua())
        })
    }

    for (var kIdx = 0; kIdx < iafValidKnives.length; kIdx++) {
        event.addAdvanced(iafValidKnives[kIdx], (item, advanced, text) => {
            if (event.shift) {
                text.add(1, Text.translatable('kubejs.iaftfc.tooltip.knife_unlock').aqua())
            }
        })
    }
})

JEIEvents.information(event => {
    event.addItem('iceandfire:dragonbone', [Text.translatable('kubejs.iaftfc.jei.bone_info')])

    for (var bIdx = 0; bIdx < iafDragonBoneTools.length; bIdx++) {
        event.addItem(iafDragonBoneTools[bIdx], [Text.translatable('kubejs.iaftfc.jei.bone_info')])
    }

    for (var sIdx = 0; sIdx < iafDragonScales.length; sIdx++) {
        event.addItem(iafDragonScales[sIdx], [Text.translatable('kubejs.iaftfc.jei.scale_info')])
    }

    for (var aIdx = 0; aIdx < iafDragonScaleArmors.length; aIdx++) {
        event.addItem(iafDragonScaleArmors[aIdx], [Text.translatable('kubejs.iaftfc.jei.scale_info')])
    }

    for (var ssIdx = 0; ssIdx < iafSerpentScales.length; ssIdx++) {
        event.addItem(iafSerpentScales[ssIdx], [Text.translatable('kubejs.iaftfc.jei.serpent_info')])
    }

    for (var saIdx = 0; saIdx < iafSerpentArmors.length; saIdx++) {
        event.addItem(iafSerpentArmors[saIdx], [Text.translatable('kubejs.iaftfc.jei.serpent_info')])
    }

    for (var kIdx = 0; kIdx < iafValidKnives.length; kIdx++) {
        event.addItem(iafValidKnives[kIdx], [Text.translatable('kubejs.iaftfc.jei.knife_info')])
    }
})
