// priority: 20
// Safe surface-grounded travel logic for The Forgotten Lands (custom:deep_caves)
// Avoids Rhino block-scoped const bugs and guarantees safe landing & optional companion transport.

ServerEvents.recipes(event => {
    event.shaped('custom:abyssal_relic', [
        'ABA',
        'ICI',
        'ABA'
    ], {
        A: 'minecraft:amethyst_shard',
        B: 'tfc:metal/sheet/brass',
        I: 'tfc:metal/ingot/wrought_iron',
        C: 'minecraft:compass'
    }).id('custom:deep_caves/abyssal_relic')

    event.shaped('alexscaves:cave_book', [
        ' A ',
        'LBP',
        ' A '
    ], {
        A: 'minecraft:amethyst_shard',
        L: '#forge:leather',
        B: 'minecraft:book',
        P: 'minecraft:paper'
    }).id('custom:alexscaves/cave_book_craft')

    event.shaped('alexscaves:spelunkery_table', [
        'PPP',
        'IWI',
        'L L'
    ], {
        P: 'minecraft:paper',
        I: 'tfc:metal/sheet/wrought_iron',
        W: '#minecraft:planks',
        L: '#tfc:lumber'
    }).id('custom:alexscaves/spelunkery_table_craft')
})

ItemEvents.rightClicked('custom:abyssal_relic', event => {
    if (event.level.isClientSide()) return

    var player = event.player
    var server = event.server
    if (!player || !server) return

    if (player.cooldowns.isOnCooldown(event.item.item)) {
        player.tell(Text.gray('The relic is still stabilizing...'))
        return
    }

    var dimId = event.level.dimension.toString()
    var bringCompanions = player.isCrouching()

    var targetDim = 'custom:deep_caves'
    var tx = Math.floor(player.x)
    var ty = 90
    var tz = Math.floor(player.z)
    var arrivalMsg = '✦ You have entered The Forgotten Lands. Right-click the relic again to return.'
    var destLevel = null
    var surfaceY = 90
    var belowBlock = null

    if (dimId !== 'custom:deep_caves') {
        destLevel = server.getLevel('custom:deep_caves')
        if (!destLevel) {
            player.tell(Text.red('✦ Dimension [custom:deep_caves] is not loaded in this world.'))
            return
        }

        player.persistentData.putDouble('dc_ret_x', player.x)
        player.persistentData.putDouble('dc_ret_y', player.y)
        player.persistentData.putDouble('dc_ret_z', player.z)
        player.persistentData.putString('dc_ret_dim', dimId)

        try {
            destLevel.getChunk(tx >> 4, tz >> 4)
            surfaceY = destLevel.getHeight('motion_blocking_no_leaves', tx, tz)
        } catch (err) {
            surfaceY = 90
        }
        if (!surfaceY || surfaceY < 62 || surfaceY > 300) surfaceY = 72

        try {
            belowBlock = destLevel.getBlock(tx, surfaceY - 1, tz)
            if (!belowBlock || !belowBlock.blockState.isSolid()) {
                server.runCommandSilent(`execute in custom:deep_caves run fill ${tx - 1} ${surfaceY - 1} ${tz - 1} ${tx + 1} ${surfaceY - 1} ${tz + 1} botania:livingrock`)
            }
        } catch (err2) {
            server.runCommandSilent(`execute in custom:deep_caves run fill ${tx - 1} ${surfaceY - 1} ${tz - 1} ${tx + 1} ${surfaceY - 1} ${tz + 1} botania:livingrock`)
        }
        // Clear headroom just in case player lands inside leaves or tall snow
        server.runCommandSilent(`execute in custom:deep_caves run fill ${tx - 1} ${surfaceY} ${tz - 1} ${tx + 1} ${surfaceY + 2} ${tz + 1} minecraft:air replace #minecraft:leaves`)
        ty = surfaceY
    } else {
        targetDim = player.persistentData.contains('dc_ret_dim') ? player.persistentData.getString('dc_ret_dim') : 'minecraft:overworld'
        tx = player.persistentData.contains('dc_ret_x') ? Math.floor(player.persistentData.getDouble('dc_ret_x')) : 0
        ty = player.persistentData.contains('dc_ret_y') ? Math.floor(player.persistentData.getDouble('dc_ret_y')) + 1 : 100
        tz = player.persistentData.contains('dc_ret_z') ? Math.floor(player.persistentData.getDouble('dc_ret_z')) : 0
        arrivalMsg = '✦ You have returned safely to the Overworld.'
    }

    player.addItemCooldown(event.item.item, 100)

    var movedCount = 0
    if (bringCompanions) {
        var box = player.boundingBox.inflate(8.0)
        var nearby = event.level.getEntitiesWithin(box)
        nearby.forEach(ent => {
            if (!ent.isLiving() || ent.isPlayer()) return
            var eid = ent.type.toString()
            var isNpc = eid.startsWith('recruits:') || eid.startsWith('workers:') || eid.startsWith('mca:') || eid === 'minecraft:villager'
            var isLeashed = (typeof ent.getLeashHolder === 'function' && ent.getLeashHolder() == player)
            var isTamed = (ent.nbt && ent.nbt.contains('Owner') && ent.nbt.getUUID('Owner').equals(player.uuid))
            if (isNpc || isLeashed || isTamed) {
                server.runCommandSilent(`effect give ${ent.uuid} minecraft:resistance 10 2 true`)
                server.runCommandSilent(`execute in ${targetDim} run tp ${ent.uuid} ${tx} ${ty} ${tz}`)
                movedCount++
            }
        })
    }

    server.runCommandSilent(`effect give ${player.username} minecraft:resistance 10 2 true`)
    server.runCommandSilent(`execute in ${targetDim} run tp ${player.username} ${tx} ${ty} ${tz}`)
    player.tell(Text.darkAqua(arrivalMsg))
    if (movedCount > 0) {
        player.tell(Text.gold(`✦ Transported ${movedCount} companion(s) / NPC(s) alongside you.`))
    }
})
