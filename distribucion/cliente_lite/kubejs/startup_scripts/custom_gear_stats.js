// priority: 20
// Fase G + P7 (Startup) - Balance Global de Picos, Herramientas y Armas + Registro real en Forge TierSortingRegistry
// Escala base TFC (TFCTiers):
//   Piedra 4.0-4.7 (Nv 0) -> Cobre 5.25 (Nv 1) -> Bronce 6.0-7.3 (Nv 2)
//   -> Hierro Forjado 8.0 (Nv 3) -> Acero 9.5 (Nv 4) -> Acero Negro 11.0 (Nv 5) -> Acero Azul/Rojo 12.0 (Nv 6)
// Regla Rhino: usar siempre var (nunca const/let) y UTF-8 puro sin BOM.

var TierSortingRegistry = Java.loadClass('net.minecraftforge.common.TierSortingRegistry')
var TFCTiers = Java.loadClass('net.dries007.tfc.common.TFCTiers')
var ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

ItemEvents.modification(event => {
    function getSortBounds(level) {
        if (level <= 2) {
            return { after: [TFCTiers.BRONZE], before: [TFCTiers.WROUGHT_IRON] }
        }
        if (level === 3) {
            return { after: [TFCTiers.WROUGHT_IRON], before: [TFCTiers.STEEL] }
        }
        if (level === 4) {
            return { after: [TFCTiers.STEEL], before: [TFCTiers.BLACK_STEEL] }
        }
        if (level === 5) {
            return { after: [TFCTiers.BLACK_STEEL], before: [TFCTiers.BLUE_STEEL, TFCTiers.RED_STEEL] }
        }
        return { after: [TFCTiers.BLUE_STEEL, TFCTiers.RED_STEEL], before: [] }
    }

    function tuneTool(id, speed, level, uses) {
        event.modify(id, item => {
            item.digSpeed = speed
            item.maxDamage = uses
            item.setTier(t => {
                t.speed = speed
                t.level = level
                t.uses = uses
            })
            try {
                var newTier = item.tier
                if (newTier && !TierSortingRegistry.isTierSorted(newTier)) {
                    var bounds = getSortBounds(level)
                    var tierId = new ResourceLocation('custom', 'tier_' + id.replace(':', '_'))
                    TierSortingRegistry.registerTier(newTier, tierId, bounds.after, bounds.before)
                }
            } catch (e) {}
        })
    }

    // =========================================================================
    // 1. NIVEL BRONCE / HIERRO FORJADO (Tier 2-3, Velocidad 7.2 - 9.2)
    // =========================================================================
    tuneTool('create_sa:experience_pickaxe', 7.2, 2, 450)
    tuneTool('twilightforest:ironwood_pickaxe', 7.8, 3, 900)
    tuneTool('occultism:infused_pickaxe', 7.8, 3, 800)
    tuneTool('alexsmobs:ghostly_pickaxe', 8.0, 3, 1200)
    tuneTool('botania:manasteel_pick', 8.2, 3, 1100)
    tuneTool('create_sa:rose_quartz_pickaxe', 8.4, 3, 1644)
    tuneTool('iceandfire:myrmex_desert_pickaxe', 8.5, 3, 1400)
    tuneTool('iceandfire:myrmex_jungle_pickaxe', 8.5, 3, 1400)
    // Nerf critico: Blazing Pickaxe era 12.0 (Acero Azul/Rojo); ahora va en Hierro Forjado alto
    tuneTool('create_sa:blazing_pickaxe', 8.8, 3, 1200)
    tuneTool('twilightforest:steeleaf_pickaxe', 8.8, 3, 900)
    tuneTool('twilightforest:knightmetal_pickaxe', 9.2, 4, 1600)

    // =========================================================================
    // 2. NIVEL ACERO / ACERO NEGRO (Tier 4-5, Velocidad 10.2 - 11.5)
    // =========================================================================
    tuneTool('botania:elementium_pickaxe', 10.2, 4, 2600)
    tuneTool('twilightforest:fiery_pickaxe', 10.4, 4, 2400)
    tuneTool('cataclysm:black_steel_pickaxe', 10.5, 5, 2800)
    tuneTool('cataclysm:black_steel_axe', 10.5, 5, 2800)
    tuneTool('cataclysm:black_steel_shovel', 10.5, 5, 2800)
    tuneTool('cataclysm:black_steel_hoe', 10.5, 5, 2800)
    tuneTool('occultism:iesnium_pickaxe', 10.6, 5, 3000)

    // Herramientas de Hueso de Dragon (claramente superiores a Piedra 4.7 y Acero 9.5)
    tuneTool('iceandfire:dragonbone_pickaxe', 11.5, 5, 2800)
    tuneTool('iceandfire:dragonbone_axe', 11.5, 5, 2800)
    tuneTool('iceandfire:dragonbone_shovel', 11.5, 5, 2800)

    // =========================================================================
    // 3. NIVEL ENDGAME MAGICO / DIMENSIONAL (Tier 6, Velocidad 13.0 - 13.5)
    // =========================================================================
    tuneTool('botania:terra_pick', 13.0, 6, 4500)
    tuneTool('enlightened_end:adamantite_pickaxe', 13.0, 6, 4800)
    tuneTool('twilightforest:mazebreaker_pickaxe', 13.5, 6, 3200)

    // =========================================================================
    // 4. CUSPIDE DRACONICA (Tier 7 Dragonsteel, Velocidad 15.5 > Acero Azul/Rojo 12.0)
    // =========================================================================
    var dragonsteelTools = [
        'iceandfire:dragonsteel_fire_pickaxe',
        'iceandfire:dragonsteel_ice_pickaxe',
        'iceandfire:dragonsteel_lightning_pickaxe',
        'iceandfire:dragonsteel_fire_axe',
        'iceandfire:dragonsteel_ice_axe',
        'iceandfire:dragonsteel_lightning_axe',
        'iceandfire:dragonsteel_fire_shovel',
        'iceandfire:dragonsteel_ice_shovel',
        'iceandfire:dragonsteel_lightning_shovel',
        'iceandfire:dragonsteel_fire_hoe',
        'iceandfire:dragonsteel_ice_hoe',
        'iceandfire:dragonsteel_lightning_hoe'
    ]
    dragonsteelTools.forEach(id => {
        tuneTool(id, 15.5, 6, 8000)
    })

    // =========================================================================
    // 5. REBALANCEO DE ARMAS ENDGAME FRENTE A TFC Y FIRSTAID
    // =========================================================================
    var dragonsteelWeapons = [
        'iceandfire:dragonsteel_fire_sword',
        'iceandfire:dragonsteel_ice_sword',
        'iceandfire:dragonsteel_lightning_sword'
    ]
    dragonsteelWeapons.forEach(id => {
        event.modify(id, item => {
            item.attackDamage = 12.0
        })
    })

    var dragonboneWeapons = [
        'iceandfire:dragonbone_sword',
        'iceandfire:dragonbone_sword_fire',
        'iceandfire:dragonbone_sword_ice',
        'iceandfire:dragonbone_sword_lightning'
    ]
    dragonboneWeapons.forEach(id => {
        event.modify(id, item => {
            item.attackDamage = 9.5
        })
    })

    event.modify('botania:manasteel_sword', item => { item.attackDamage = 7.5 })
    event.modify('botania:elementium_sword', item => { item.attackDamage = 9.0 })
    event.modify('botania:terra_sword', item => { item.attackDamage = 11.0 })

    // 5. Armas gigantes Endgame Cataclysm (balanceadas con alcance Better Combat y FirstAid)
    event.modify('cataclysm:the_incinerator', item => { item.attackDamage = 14.0 })
    event.modify('cataclysm:soul_render', item => { item.attackDamage = 13.5 })
    event.modify('cataclysm:the_annihilator', item => { item.attackDamage = 14.0 })
    event.modify('cataclysm:ancient_spear', item => { item.attackDamage = 11.5 })
})
