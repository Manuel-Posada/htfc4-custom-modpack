// priority: 25
// Desactiva los vehiculos prearmados finales de Immersive Aircraft y Ultimate Car Mod
// para que Valkyrien Skies 2 + Eureka! + Create sean los protagonistas del transporte,
// SIN romper las piezas intermedias que HardRock TFC 4 usa en Immersive Engineering, Ad Astra y Compact Machines.

ServerEvents.recipes(event => {
    var blockedVehicles = [
        'immersive_aircraft:airship',
        'immersive_aircraft:cargo_airship',
        'immersive_aircraft:warship',
        'immersive_aircraft:biplane',
        'immersive_aircraft:gyrodyne',
        'immersive_aircraft:quadrocopter',
        'immersive_aircraft:bamboo_hopper',
        'car:car_workshop',
        'car:car_workshop_outter'
    ]
    blockedVehicles.forEach(item => event.remove({ output: item }))
})
