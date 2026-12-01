// priority: 20
// Registers the Relic of the Forgotten Lands with explicit vanilla compass frame texture

StartupEvents.registry('item', event => {
    event.create('custom:abyssal_relic')
        .texture('minecraft:item/recovery_compass_16')
        .displayName('Relic of the Forgotten Lands')
        .tooltip('§7Right-click to travel to §3The Forgotten Lands §7(Alex\'s Caves & Wild Magic).')
        .tooltip('§7Sneak + Right-click to bring nearby Tamed Companions & Recruits with you.')
        .tooltip('§7Use again inside to return safely to your exact Overworld coordinates.')
        .maxStackSize(1)
        .glow(true)
})
