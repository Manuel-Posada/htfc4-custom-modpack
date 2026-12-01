// priority: 17
// P4 - Integracion de armas, armaduras, escudos, estaciones y ojos de L_Enders_Cataclysm en TFC
// Regla Rhino: usar siempre var (nunca const/let) y UTF-8 puro sin BOM.

ServerEvents.recipes(event => {
    // 1. Eliminar recetas 3x3 estandar pasadas a Yunque TFC (Tier 5-6)
    var anvilConverted = [
        'cataclysm:black_steel_sword',
        'cataclysm:black_steel_pickaxe',
        'cataclysm:black_steel_axe',
        'cataclysm:black_steel_shovel',
        'cataclysm:black_steel_hoe',
        'cataclysm:ancient_spear',
        'cataclysm:soul_render',
        'cataclysm:the_annihilator'
    ]
    for (var i = 0; i < anvilConverted.length; i++) {
        event.remove({ id: anvilConverted[i] })
    }

    // 2. Armaduras Smithing sobre Red Steel / Blue Steel / Black Steel de TFC
    var armorSlots = [
        { cat: 'helmet', tfc: 'helmet' },
        { cat: 'chestplate', tfc: 'chestplate' },
        { cat: 'leggings', tfc: 'greaves' },
        { cat: 'boots', tfc: 'boots' }
    ]
    for (var a = 0; a < armorSlots.length; a++) {
        var slot = armorSlots[a]
        event.replaceInput(
            { id: 'cataclysm:smithing/ignitium_' + slot.cat },
            'minecraft:netherite_' + slot.cat,
            'tfc:metal/' + slot.tfc + '/red_steel'
        )
        event.replaceInput(
            { id: 'cataclysm:smithing/cursium_' + slot.cat },
            'minecraft:netherite_' + slot.cat,
            'tfc:metal/' + slot.tfc + '/blue_steel'
        )
    }

    event.replaceInput({ id: 'cataclysm:smithing/monstrous_helm' }, 'minecraft:netherite_helmet', 'tfc:metal/helmet/black_steel')
    event.replaceInput({ id: 'cataclysm:smithing/monstrous_helm' }, 'minecraft:netherite_upgrade_smithing_template', 'tfc:metal/double_sheet/black_steel')
    event.replaceInput({ id: 'cataclysm:ignitium_upgrade_smithing_template' }, 'minecraft:netherite_upgrade_smithing_template', 'tfc:metal/double_sheet/red_steel')
    event.replaceInput({ id: 'cataclysm:cursium_upgrade_smithing_template' }, 'minecraft:netherite_upgrade_smithing_template', 'tfc:metal/double_sheet/blue_steel')
    event.replaceInput({ id: 'cataclysm:cursium_upgrade_smithing_template' }, 'minecraft:gold_ingot', '#forge:ingots/gold')

    // 3. Armas, escudos, estaciones y accesorios de combate adaptados a metales TFC
    event.replaceInput({ id: 'cataclysm:the_incinerator' }, 'minecraft:netherite_sword', 'tfc:metal/sword/red_steel')
    event.replaceInput({ id: 'cataclysm:bulwark_of_the_flame' }, 'minecraft:shield', 'tfc:metal/shield/red_steel')
    event.replaceInput({ id: 'cataclysm:azure_sea_shield' }, 'minecraft:gold_ingot', 'tfc:metal/sheet/gold')
    event.replaceInput({ id: 'cataclysm:azure_sea_shield' }, 'minecraft:gold_nugget', '#forge:nuggets/gold')
    event.replaceInput({ id: 'cataclysm:black_steel_targe' }, '#minecraft:planks', '#tfc:lumber')
    event.replaceInput({ id: 'cataclysm:mechanical_fusion_anvil' }, 'minecraft:anvil', 'tfc:metal/anvil/steel')
    event.replaceInput({ id: 'cataclysm:laser_gatling' }, 'minecraft:iron_ingot', 'tfc:metal/sheet/steel')
    event.replaceInput({ id: 'cataclysm:meat_shredder' }, 'minecraft:iron_block', 'tfc:metal/double_sheet/steel')
    event.replaceInput({ id: 'cataclysm:belt_of_beginner' }, 'minecraft:iron_ingot', '#forge:ingots/wrought_iron')
    event.replaceInput({ id: 'cataclysm:netherite_effigy' }, 'minecraft:gold_ingot', '#forge:ingots/gold')
    event.replaceInput({ id: 'cataclysm:netherite_effigy' }, 'minecraft:netherite_ingot', 'tfc:metal/ingot/red_steel')

    // 4. Ojos de jefe, invocacion del Leviatan y bloques de piedra en TFC
    event.replaceInput({ id: 'cataclysm:cursed_eye' }, 'minecraft:gold_ingot', '#forge:ingots/gold')
    event.replaceInput({ id: 'cataclysm:desert_eye' }, 'minecraft:gold_ingot', '#forge:ingots/gold')
    event.replaceInput({ id: 'cataclysm:desert_eye' }, 'minecraft:chiseled_sandstone', '#forge:sandstone')
    event.replaceInput({ id: 'cataclysm:flame_eye' }, 'minecraft:netherite_scrap', 'tfc:metal/ingot/black_steel')
    event.replaceInput({ id: 'cataclysm:monstrous_eye' }, 'minecraft:netherite_scrap', 'tfc:metal/ingot/black_steel')
    event.replaceInput({ id: 'cataclysm:monstrous_eye' }, 'minecraft:blackstone', '#forge:stone')
    event.replaceInput({ id: 'cataclysm:storm_eye' }, 'minecraft:lightning_rod', 'tfc:metal/rod/copper')

    var abyssalIds = ['cataclysm:abyssal_sacrifice', 'cataclysm:abyssal_sacrifice2']
    for (var k = 0; k < abyssalIds.length; k++) {
        event.replaceInput({ id: abyssalIds[k] }, 'minecraft:iron_block', 'tfc:metal/double_sheet/wrought_iron')
        event.replaceInput({ id: abyssalIds[k] }, 'minecraft:gold_block', 'tfc:metal/double_sheet/gold')
    }

    var stoneBlockIds = [
        'cataclysm:frosted_stone_bricks',
        'cataclysm:stone_tiles',
        'cataclysm:stone_pillar',
        'cataclysm:azure_seastone'
    ]
    for (var s = 0; s < stoneBlockIds.length; s++) {
        event.replaceInput({ id: stoneBlockIds[s] }, 'minecraft:stone_bricks', '#forge:stone_bricks')
        event.replaceInput({ id: stoneBlockIds[s] }, 'minecraft:stone', '#forge:stone')
    }

    // 5. Compatibilidad TFC para Cursed Bow y Blazing Grips
    event.replaceInput({ id: 'cataclysm:cursed_bow' }, 'minecraft:string', '#forge:string')
    event.replaceInput({ id: 'cataclysm:blazing_grips' }, 'minecraft:nether_brick', 'tfc:fire_brick')
})
