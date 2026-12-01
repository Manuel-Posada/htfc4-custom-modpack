// priority: 19
// Fase E / Pulido P1 - XP Estricta por Arma/Accion, Sinergias Cruzadas y Primeros Auxilios por Extremidad
// Regla Rhino: usar siempre var (nunca const/let dentro de bloques) y UTF-8 puro sin BOM.

function tfccMaxTagRank(player, prefix, maxRank) {
    for (var i = maxRank; i >= 1; i--) {
        if (player.tags.contains(prefix + i)) {
            return i
        }
    }
    return 0
}

function tfccAddSkillXp(server, player, category, amount) {
    var rounded = Math.round(amount)
    if (rounded <= 0) return
    server.runCommandSilent('puffish_skills experience add ' + player.username + ' ' + category + ' ' + rounded)
}

function tfccClassifyCombat(source, attacker) {
    var msgId = ''
    try {
        msgId = String(source.getMsgId ? source.getMsgId() : (source.getType ? source.getType() : '')).toLowerCase()
    } catch (e) {}

    if (
        msgId.indexOf('arrow') !== -1 ||
        msgId.indexOf('trident') !== -1 ||
        msgId.indexOf('thrown') !== -1 ||
        msgId.indexOf('projectile') !== -1 ||
        msgId.indexOf('cannon') !== -1 ||
        msgId.indexOf('bullet') !== -1 ||
        msgId.indexOf('shot') !== -1 ||
        msgId.indexOf('firework') !== -1
    ) {
        return 'ranged'
    }

    if (
        msgId.indexOf('magic') !== -1 ||
        msgId.indexOf('sonic') !== -1 ||
        msgId.indexOf('lightning') !== -1 ||
        msgId.indexOf('spell') !== -1 ||
        msgId.indexOf('wither') !== -1
    ) {
        return 'magic'
    }

    var held = attacker.mainHandItem
    if (!held || held.isEmpty()) {
        return 'unarmed_blunt'
    }

    var id = String(held.id).toLowerCase()
    if (
        id.indexOf('bow') !== -1 ||
        id.indexOf('crossbow') !== -1 ||
        id.indexOf('sling') !== -1 ||
        id.indexOf('musket') !== -1 ||
        id.indexOf('pistol') !== -1 ||
        id.indexOf('rifle') !== -1 ||
        id.indexOf('blunderbuss') !== -1
    ) {
        return 'ranged'
    }
    if (
        id.indexOf('spell_book') !== -1 ||
        id.indexOf('wand') !== -1 ||
        id.indexOf('staff') !== -1 ||
        id.indexOf('ars_nouveau:') === 0 ||
        id.indexOf('ars_elemental:') === 0
    ) {
        return 'magic'
    }
    if (
        id.indexOf('hammer') !== -1 ||
        id.indexOf('mace') !== -1 ||
        id.indexOf('club') !== -1 ||
        id.indexOf('gauntlet') !== -1 ||
        id.indexOf('knuckle') !== -1
    ) {
        return 'unarmed_blunt'
    }
    if (
        id.indexOf('sword') !== -1 ||
        id.indexOf('axe') !== -1 ||
        id.indexOf('knife') !== -1 ||
        id.indexOf('dagger') !== -1 ||
        id.indexOf('spear') !== -1 ||
        id.indexOf('halberd') !== -1 ||
        id.indexOf('glaive') !== -1 ||
        id.indexOf('pike') !== -1 ||
        id.indexOf('scythe') !== -1 ||
        id.indexOf('javelin') !== -1 ||
        id.indexOf('katana') !== -1 ||
        id.indexOf('rapier') !== -1
    ) {
        return 'blade_axe'
    }
    return 'unarmed_blunt'
}

// 1. XP organica precisa por bloque: tala, mineria, cultivos
BlockEvents.broken(event => {
    try {
        var player = event.player
        if (!player || player.isCreative()) return
        var block = event.block
        if (!block) return

        var tick = event.server.tickCount
        var lastTick = player.persistentData.getInt('tfcc_last_block_xp_tick')
        if (tick - lastTick < 4) return
        player.persistentData.putInt('tfcc_last_block_xp_tick', tick)

        var bid = String(block.id)
        if (block.hasTag('minecraft:logs') || block.hasTag('minecraft:planks') || bid.indexOf('tfc:wood/') === 0) {
            tfccAddSkillXp(event.server, player, 'forestry_carpentry', 7)
            tfccAddSkillXp(event.server, player, 'martial_strength', 1)
        } else if (block.hasTag('forge:ores') || bid.indexOf('tfc:ore/') === 0) {
            tfccAddSkillXp(event.server, player, 'mining_metallurgy', 9)
            tfccAddSkillXp(event.server, player, 'martial_strength', 1)
        } else if (block.hasTag('tfc:crops') || bid.indexOf('farmersdelight:') === 0 || bid.indexOf('firmalife:') === 0 || bid.indexOf('tfc:plant/') === 0) {
            tfccAddSkillXp(event.server, player, 'agronomy_cooking', 6)
        } else if (block.hasTag('minecraft:mineable/pickaxe')) {
            tfccAddSkillXp(event.server, player, 'mining_metallurgy', 3)
        }
    } catch (e) {}
})

// 2. XP por crafteo segun oficio real (ingenieria, magia, carpinteria, cocina, medicina)
ItemEvents.crafted(event => {
    try {
        var player = event.player
        if (!player || player.isCreative()) return
        var item = event.item
        if (!item || item.isEmpty()) return

        var tick = event.server.tickCount
        var lastCraft = player.persistentData.getInt('tfcc_last_craft_xp_tick')
        if (tick - lastCraft < 6) return
        player.persistentData.putInt('tfcc_last_craft_xp_tick', tick)

        var id = String(item.id)
        if (
            id.indexOf('botania:') === 0 || id.indexOf('ars_nouveau:') === 0 ||
            id.indexOf('ars_elemental:') === 0 || id.indexOf('ars_creo:') === 0 ||
            id.indexOf('occultism:') === 0 || id.indexOf('waystones:') === 0
        ) {
            tfccAddSkillXp(event.server, player, 'arcane_paths', 12)
        } else if (
            id.indexOf('create:') === 0 || id.indexOf('createmetallurgy:') === 0 ||
            id.indexOf('createbigcannons:') === 0 || id.indexOf('immersiveengineering:') === 0 ||
            id.indexOf('vs_eureka:') === 0 || id.indexOf('valkyrienskies:') === 0 ||
            id.indexOf('pneumaticcraft:') === 0 || id.indexOf('ad_astra:') === 0 ||
            id.indexOf('mekanism:') === 0 || id.indexOf('firmaciv:') === 0 ||
            id === 'tfc:brass_mechanisms' || id.indexOf('redstone') !== -1
        ) {
            tfccAddSkillXp(event.server, player, 'engineering_navigation', 8)
        } else if (id.indexOf('firstaid:') === 0 || id === 'kubejs:healing_paste') {
            tfccAddSkillXp(event.server, player, 'first_aid_medicine', 10)
        } else if (
            id.indexOf('farmersdelight:') === 0 || id.indexOf('firmalife:') === 0 ||
            id.indexOf('tfcfertigation:') === 0 || id.indexOf('tfc:food/') === 0 ||
            id === 'tfc:compost'
        ) {
            tfccAddSkillXp(event.server, player, 'agronomy_cooking', 6)
        } else if (
            id.indexOf('plank') !== -1 || id.indexOf('lumber') !== -1 ||
            id.indexOf('boat') !== -1 || id.indexOf('barrel') !== -1 ||
            id.indexOf('fence') !== -1 || id.indexOf('chest') !== -1 ||
            id.indexOf('table') !== -1
        ) {
            tfccAddSkillXp(event.server, player, 'forestry_carpentry', 6)
        }
    } catch (e) {}
})

// 3. Combate: XP estrictamente separada por arma + sinergia de puno y armas melee con topes PVP
EntityEvents.hurt(event => {
    try {
        var source = event.source
        if (!source) return

        // Registrar golpe recibido en jugador para orientar maestria de Primeros Auxilios por extremidad
        if (event.entity && event.entity.isPlayer()) {
            var victim = event.entity
            var dmgType = String(source.getType ? source.getType() : '')
            var limb = 'body'
            if (dmgType.indexOf('fall') !== -1) {
                limb = 'feet'
            } else if (dmgType.indexOf('arrow') !== -1 || dmgType.indexOf('explosion') !== -1) {
                limb = 'head'
            } else {
                var limbs = ['head', 'body', 'arms', 'legs', 'feet']
                limb = limbs[Math.floor(Math.random() * limbs.length)]
            }
            victim.persistentData.putString('tfcc_last_limb_hit', limb)
        }

        var attacker = source.player
        if (!attacker) return

        var kind = tfccClassifyCombat(source, attacker)
        var rawDmg = Math.max(1, event.damage)

        // XP estrictamente separada segun arma/proyectil real
        if (kind === 'ranged') {
            tfccAddSkillXp(event.server, attacker, 'marksmanship', Math.max(2, rawDmg * 0.85))
            return
        }
        if (kind === 'magic') {
            tfccAddSkillXp(event.server, attacker, 'arcane_paths', Math.max(2, rawDmg * 0.90))
            return
        }

        var fistRank = tfccMaxTagRank(attacker, 'tfcc_fist_', 8)
        var synRank = tfccMaxTagRank(attacker, 'tfcc_melee_syn_', 6)
        var woodStr = tfccMaxTagRank(attacker, 'tfcc_wood_str_', 5)
        var mineStr = tfccMaxTagRank(attacker, 'tfcc_mine_str_', 4)
        var bladeStr = tfccMaxTagRank(attacker, 'tfcc_blade_str_', 4)
        var meleePool = (fistRank * 0.20) + (woodStr * 0.16) + (mineStr * 0.18) + (bladeStr * 0.20)

        var held = attacker.mainHandItem
        var isUnarmed = (!held || held.isEmpty())

        if (isUnarmed) {
            if (fistRank > 0) {
                var fistBonus = fistRank * 0.20
                if (event.entity && event.entity.isPlayer() && fistBonus > 2.5) {
                    fistBonus = 2.5
                }
                event.damage = event.damage + fistBonus
            }
            tfccAddSkillXp(event.server, attacker, 'martial_strength', Math.max(2, rawDmg * 0.95))
            return
        }

        if (synRank > 0 && meleePool > 0) {
            var mult = 0.08 * synRank
            var weaponBonus = meleePool * mult
            if (event.entity && event.entity.isPlayer() && weaponBonus > 3.5) {
                weaponBonus = 3.5
            }
            event.damage = event.damage + weaponBonus
        }

        if (kind === 'unarmed_blunt') {
            tfccAddSkillXp(event.server, attacker, 'martial_strength', Math.max(2, rawDmg * 0.90))
        } else {
            // Espadas, hachas, cuchillos, lanzas: principal Esgrima (85%) + minimo acondicionamiento Fuerza (15%), 0 Punteria
            tfccAddSkillXp(event.server, attacker, 'blade_axe', Math.max(2, rawDmg * 0.85))
            if (rawDmg >= 4) {
                tfccAddSkillXp(event.server, attacker, 'martial_strength', Math.max(1, rawDmg * 0.15))
            }
        }
    } catch (e) {}
})

EntityEvents.death(event => {
    try {
        var source = event.source
        if (!source || !source.player) return
        var attacker = source.player
        var kind = tfccClassifyCombat(source, attacker)
        if (kind === 'ranged') {
            tfccAddSkillXp(event.server, attacker, 'marksmanship', 24)
        } else if (kind === 'magic') {
            tfccAddSkillXp(event.server, attacker, 'arcane_paths', 24)
        } else if (kind === 'unarmed_blunt') {
            tfccAddSkillXp(event.server, attacker, 'martial_strength', 26)
        } else {
            tfccAddSkillXp(event.server, attacker, 'blade_axe', 24)
            tfccAddSkillXp(event.server, attacker, 'martial_strength', 4)
        }
    } catch (e) {}
})

// 4. Sinergia de Capacidad de Carga (Fuerza + Vigor + Silvicultura + Mineria + Ingenieria) cada 40 ticks
PlayerEvents.tick(event => {
    try {
        var player = event.player
        if (!player || player.level.isClientSide()) return
        if (event.server.tickCount % 40 !== 0) return

        var carryPower = 0
        carryPower += tfccMaxTagRank(player, 'tfcc_carry_str_', 5)
        carryPower += tfccMaxTagRank(player, 'tfcc_carry_end_', 5)
        carryPower += tfccMaxTagRank(player, 'tfcc_wood_str_', 5)
        carryPower += tfccMaxTagRank(player, 'tfcc_mine_str_', 4)
        carryPower += tfccMaxTagRank(player, 'tfcc_carry_eng_', 4)

        if (carryPower <= 0) return

        if (carryPower >= 2 && player.hasEffect('tfc:exhausted')) {
            player.removeEffect('tfc:exhausted')
        }
        if (carryPower >= 5 && player.hasEffect('tfc:overburdened')) {
            player.potionEffects.add('minecraft:speed', 50, 0, true, false)
        }
        if (carryPower >= 10 && player.hasEffect('tfc:overburdened')) {
            player.removeEffect('tfc:overburdened')
        }
    } catch (e) {}
})

// 5. Maestria progresiva en Primeros Auxilios por extremidad + transferencia cruzada al resto
ItemEvents.rightClicked(event => {
    try {
        var player = event.player
        if (!player || player.level.isClientSide()) return
        var item = event.item
        if (!item) return

        var itemId = String(item.id)
        if (
            itemId !== 'firstaid:bandage' &&
            itemId !== 'firstaid:plaster' &&
            itemId !== 'firstaid:morphine' &&
            itemId !== 'kubejs:healing_paste'
        ) {
            return
        }

        var tick = event.server.tickCount
        var lastMedTick = player.persistentData.getInt('tfcc_last_med_tick')
        if (tick - lastMedTick < 25) return
        player.persistentData.putInt('tfcc_last_med_tick', tick)

        var limbSkill = tfccMaxTagRank(player, 'tfcc_fa_limb_', 5)
        var saveRank = tfccMaxTagRank(player, 'tfcc_fa_save_', 5)
        var debuffRank = tfccMaxTagRank(player, 'tfcc_fa_debuff_', 5)
        var agriHeal = tfccMaxTagRank(player, 'tfcc_agri_heal_', 4)

        tfccAddSkillXp(event.server, player, 'first_aid_medicine', 16 + (agriHeal * 3))

        var limb = player.persistentData.getString('tfcc_last_limb_hit')
        if (!limb || limb === '') {
            limb = 'body'
        }
        var limbKey = 'tfcc_fa_xp_' + limb
        var prevXp = player.persistentData.getInt(limbKey)
        var newXp = prevXp + 4
        player.persistentData.putInt(limbKey, newXp)

        var globalXp = player.persistentData.getInt('tfcc_fa_xp_global') + 1
        player.persistentData.putInt('tfcc_fa_xp_global', globalXp)

        var prevLv = Math.min(10, Math.floor(prevXp / 8))
        var newLv = Math.min(10, Math.floor(newXp / 8))
        var globalLv = Math.min(5, Math.floor(globalXp / 12))

        var regenTicks = 30 + (newLv * 8) + (globalLv * 6) + (limbSkill * 10) + (agriHeal * 7)
        player.potionEffects.add('minecraft:regeneration', regenTicks, 0, true, false)

        if (saveRank > 0 && (itemId === 'firstaid:bandage' || itemId === 'firstaid:plaster')) {
            if (Math.random() < (0.07 * saveRank)) {
                player.give(Item.of(itemId, 1))
                player.statusMessage = Text.green('Aid supply saved!')
            }
        }

        if (debuffRank >= 1) {
            player.removeEffect('minecraft:nausea')
            player.removeEffect('minecraft:blindness')
        }
        if (debuffRank >= 2) {
            player.removeEffect('minecraft:slowness')
            player.removeEffect('minecraft:mining_fatigue')
        }
        if (debuffRank >= 4) {
            player.removeEffect('minecraft:weakness')
        }
        if (debuffRank >= 3 || limbSkill >= 3) {
            player.potionEffects.add('minecraft:absorption', 160 + (debuffRank >= 5 ? 60 : 0), 0, true, false)
        }

        if (newLv > prevLv) {
            player.tell(Text.aqua('First Aid Mastery (' + limb + '): Tier ' + newLv + '!'))
        }
    } catch (e) {}
})
