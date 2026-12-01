// priority: 10
// Parches comunitarios HTFC4 - Balance de durabilidad de tenazas metalicas (TFCHotOrNot)
// Regla Rhino: usar siempre var (nunca const/let).

ItemEvents.modification(event => {
    var tongsDurability = {
        'tfchotornot:tongs/copper': 360,
        'tfchotornot:tongs/bismuth': 320,
        'tfchotornot:tongs/tin': 320,
        'tfchotornot:tongs/zinc': 320,
        'tfchotornot:tongs/brass': 480,
        'tfchotornot:tongs/bronze': 520,
        'tfchotornot:tongs/bismuth_bronze': 520,
        'tfchotornot:tongs/black_bronze': 560,
        'tfchotornot:tongs/rose_gold': 480,
        'tfchotornot:tongs/gold': 420,
        'tfchotornot:tongs/silver': 420,
        'tfchotornot:tongs/sterling_silver': 460,
        'tfchotornot:tongs/nickel': 560,
        'tfchotornot:tongs/cast_iron': 640,
        'tfchotornot:tongs/wrought_iron': 780,
        'tfchotornot:tongs/steel': 1100,
        'tfchotornot:tongs/black_steel': 1600,
        'tfchotornot:tongs/blue_steel': 2200,
        'tfchotornot:tongs/red_steel': 2200
    }

    var keys = Object.keys(tongsDurability)
    for (var i = 0; i < keys.length; i++) {
        var itemId = keys[i]
        var maxDmg = tongsDurability[itemId]
        try {
            event.modify(itemId, item => {
                item.maxDamage = maxDmg
            })
        } catch (err) {
            // Ignorar si alguna variante no existe en la version instalada
        }
    }
})
