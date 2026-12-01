// priority: 20
// Meta 3.4 (Startup) - Rebalanceo de Armas Endgame frente a TFC (Acero Negro / Azul / Rojo) y FirstAid
// Evita armas rotas de 25+ de dano que anulen la metalurgia de TFC y el PvE tactico

ItemEvents.modification(event => {
    // Ice and Fire: Dragonsteel pasa de ~25 dano a Tier Endgame justo (12.0, por encima de Acero Azul/Rojo ~9-10)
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

    // Botania: Manasteel ~ Acero (7.5), Elementium ~ Acero Negro (9.0), Terra Blade = Endgame (11.0)
    event.modify('botania:manasteel_sword', item => { item.attackDamage = 7.5 })
    event.modify('botania:elementium_sword', item => { item.attackDamage = 9.0 })
    event.modify('botania:terra_sword', item => { item.attackDamage = 11.0 })
})
