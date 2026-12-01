// priority: 12
// Forja en 2 fases (Anvil -> Welding) para Cataclysm e Ice and Fire Dragonsteel
// Regla Rhino: usar siempre var (nunca const/let).

StartupEvents.registry('item', event => {
    var forgedParts = [
        ['cursium_double_ingot', 'Cursium Double Ingot'],
        ['ancient_metal_double_ingot', 'Ancient Metal Double Ingot'],
        ['cataclysm_black_steel_double_ingot', 'Abyssal Black Steel Double Ingot'],
        ['dragonsteel_fire_double_ingot', 'Fire Dragonsteel Double Ingot'],
        ['dragonsteel_ice_double_ingot', 'Ice Dragonsteel Double Ingot'],
        ['dragonsteel_lightning_double_ingot', 'Lightning Dragonsteel Double Ingot'],
        ['unfinished_soul_render', 'Unfinished Soul Render Blade'],
        ['unfinished_the_annihilator', 'Unfinished Annihilator Head'],
        ['unfinished_ancient_spear', 'Unfinished Ancient Spearhead'],
        ['unfinished_cataclysm_black_steel_sword', 'Unfinished Abyssal Black Steel Blade'],
        ['unfinished_cataclysm_black_steel_pickaxe', 'Unfinished Abyssal Black Steel Pickaxe Head'],
        ['unfinished_cataclysm_black_steel_axe', 'Unfinished Abyssal Black Steel Axe Head'],
        ['unfinished_cataclysm_black_steel_shovel', 'Unfinished Abyssal Black Steel Shovel Head'],
        ['unfinished_cataclysm_black_steel_hoe', 'Unfinished Abyssal Black Steel Hoe Head'],
        ['unfinished_dragonsteel_fire_helmet', 'Unfinished Fire Dragonsteel Helmet'],
        ['unfinished_dragonsteel_fire_chestplate', 'Unfinished Fire Dragonsteel Chestplate'],
        ['unfinished_dragonsteel_fire_leggings', 'Unfinished Fire Dragonsteel Greaves'],
        ['unfinished_dragonsteel_fire_boots', 'Unfinished Fire Dragonsteel Boots'],
        ['unfinished_dragonsteel_fire_sword', 'Unfinished Fire Dragonsteel Sword Blade'],
        ['unfinished_dragonsteel_fire_pickaxe', 'Unfinished Fire Dragonsteel Pickaxe Head'],
        ['unfinished_dragonsteel_fire_axe', 'Unfinished Fire Dragonsteel Axe Head'],
        ['unfinished_dragonsteel_fire_shovel', 'Unfinished Fire Dragonsteel Shovel Head'],
        ['unfinished_dragonsteel_fire_hoe', 'Unfinished Fire Dragonsteel Hoe Head'],
        ['unfinished_dragonsteel_ice_helmet', 'Unfinished Ice Dragonsteel Helmet'],
        ['unfinished_dragonsteel_ice_chestplate', 'Unfinished Ice Dragonsteel Chestplate'],
        ['unfinished_dragonsteel_ice_leggings', 'Unfinished Ice Dragonsteel Greaves'],
        ['unfinished_dragonsteel_ice_boots', 'Unfinished Ice Dragonsteel Boots'],
        ['unfinished_dragonsteel_ice_sword', 'Unfinished Ice Dragonsteel Sword Blade'],
        ['unfinished_dragonsteel_ice_pickaxe', 'Unfinished Ice Dragonsteel Pickaxe Head'],
        ['unfinished_dragonsteel_ice_axe', 'Unfinished Ice Dragonsteel Axe Head'],
        ['unfinished_dragonsteel_ice_shovel', 'Unfinished Ice Dragonsteel Shovel Head'],
        ['unfinished_dragonsteel_ice_hoe', 'Unfinished Ice Dragonsteel Hoe Head'],
        ['unfinished_dragonsteel_lightning_helmet', 'Unfinished Lightning Dragonsteel Helmet'],
        ['unfinished_dragonsteel_lightning_chestplate', 'Unfinished Lightning Dragonsteel Chestplate'],
        ['unfinished_dragonsteel_lightning_leggings', 'Unfinished Lightning Dragonsteel Greaves'],
        ['unfinished_dragonsteel_lightning_boots', 'Unfinished Lightning Dragonsteel Boots'],
        ['unfinished_dragonsteel_lightning_sword', 'Unfinished Lightning Dragonsteel Sword Blade'],
        ['unfinished_dragonsteel_lightning_pickaxe', 'Unfinished Lightning Dragonsteel Pickaxe Head'],
        ['unfinished_dragonsteel_lightning_axe', 'Unfinished Lightning Dragonsteel Axe Head'],
        ['unfinished_dragonsteel_lightning_shovel', 'Unfinished Lightning Dragonsteel Shovel Head'],
        ['unfinished_dragonsteel_lightning_hoe', 'Unfinished Lightning Dragonsteel Hoe Head']
    ]
    for (var i = 0; i < forgedParts.length; i++) {
        var partId = forgedParts[i][0]
        event.create(partId).texture('kubejs:item/' + partId)
    }
})
