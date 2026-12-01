// priority: 20
// Meta 3.1 - Rebalanceo de Eureka! Ships para HardRock TerraFirmaCraft 4 (1.20.1)
// Progresion:
//   - Era 2 (Cobre / Bronce / Hierro Forjado): Floater, Ballast, Anchor, Ship Helm (navegacion maritima)
//   - Era 3 (Laton / Acero / Create + IE): Ship Engine y Balloons (dirigibles y naves motorizadas)

ServerEvents.recipes(event => {
    // 1. Eliminar recetas originales de Eureka! (muy baratas o con materiales vanilla inexistentes en TFC)
    var eurekaRemove = [
        'vs_eureka:floater',
        'vs_eureka:ballast',
        'vs_eureka:anchor',
        'vs_eureka:engine',
        'vs_eureka:balloon_leather',
        'vs_eureka:balloon_membrane',
        'vs_eureka:balloon_paper',
        'vs_eureka:balloon_wool',
        'vs_eureka:oak_ship_helm',
        'vs_eureka:spruce_ship_helm',
        'vs_eureka:birch_ship_helm',
        'vs_eureka:jungle_ship_helm',
        'vs_eureka:acacia_ship_helm',
        'vs_eureka:dark_oak_ship_helm',
        'vs_eureka:crimson_ship_helm',
        'vs_eureka:warped_ship_helm'
    ]

    eurekaRemove.forEach(id => event.remove({ id: id }))

    // 2. FLOATER (Era 2 - Bronce/Cobre y carpinteria TFC)
    event.shaped('2x vs_eureka:floater', [
        'LPL',
        'CSC',
        'LPL'
    ], {
        L: '#tfc:lumber',
        P: '#minecraft:planks',
        C: '#forge:cloth',
        S: 'tfc:metal/sheet/copper'
    }).id('custom:eureka/floater')

    // 3. BALLAST (Era 2 - Hierro fundido/forjado + piedra TFC)
    event.shaped('2x vs_eureka:ballast', [
        'SIS',
        'IDI',
        'SIS'
    ], {
        S: '#forge:stone',
        I: 'tfc:metal/sheet/wrought_iron',
        D: 'tfc:metal/double_ingot/cast_iron'
    }).id('custom:eureka/ballast')

    // 4. ANCHOR (Era 2 - Hierro forjado)
    event.shaped('vs_eureka:anchor', [
        ' C ',
        'RDR',
        'DID'
    ], {
        C: 'tfc:metal/chain/wrought_iron',
        R: 'tfc:metal/rod/wrought_iron',
        D: 'tfc:metal/double_ingot/wrought_iron',
        I: 'tfc:metal/sheet/wrought_iron'
    }).id('custom:eureka/anchor')

    // 5. SHIP HELM PRINCIPAL (Era 2 avanzada - Hierro forjado + Laton + Create temprano)
    event.shaped('vs_eureka:oak_ship_helm', [
        'PBP',
        'GKG',
        'ICI'
    ], {
        P: '#minecraft:planks',
        B: 'tfc:metal/sheet/brass',
        G: 'create:cogwheel',
        K: 'minecraft:compass',
        I: 'tfc:metal/sheet/wrought_iron',
        C: 'create:andesite_casing'
    }).id('custom:eureka/ship_helm_main')

    // Permitir convertir el timon principal en cualquiera de las variantes visuales via Cortapiedras
    var helmVariants = [
        'vs_eureka:oak_ship_helm',
        'vs_eureka:spruce_ship_helm',
        'vs_eureka:birch_ship_helm',
        'vs_eureka:jungle_ship_helm',
        'vs_eureka:acacia_ship_helm',
        'vs_eureka:dark_oak_ship_helm',
        'vs_eureka:crimson_ship_helm',
        'vs_eureka:warped_ship_helm'
    ]

    helmVariants.forEach(variant => {
        event.stonecutting(variant, helmVariants)
            .id(`custom:eureka/helm_variant_${variant.split(':')[1]}`)
    })

    // 6. SHIP ENGINE (Era 3 - Acero + Create + Ingenieria)
    event.shaped('vs_eureka:engine', [
        'SPS',
        'GBG',
        'DFD'
    ], {
        S: 'tfc:metal/sheet/steel',
        P: 'create:propeller',
        G: 'create:cogwheel',
        B: 'create:brass_casing',
        D: 'tfc:metal/double_ingot/wrought_iron',
        F: 'create:fluid_pipe'
    }).id('custom:eureka/engine')

    // 7. BALLOON (Era 3 - Aeronaves: tela industrial de IE + seda TFC + varillas de laton)
    event.shaped('4x vs_eureka:balloon', [
        'HSH',
        'SRS',
        'HSH'
    ], {
        H: 'immersiveengineering:hemp_fabric',
        S: 'tfc:silk_cloth',
        R: 'tfc:metal/rod/brass'
    }).id('custom:eureka/balloon')
})
