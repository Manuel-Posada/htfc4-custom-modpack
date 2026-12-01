package com.tfccavesbridge.mixin;

import com.github.alexmodguy.alexscaves.server.config.BiomeGenerationNoiseCondition;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.gen.Accessor;

import java.util.List;

@Mixin(value = BiomeGenerationNoiseCondition.class, remap = false)
public interface BiomeGenerationNoiseConditionAccessor {
    @Accessor("distanceFromSpawn")
    int tfcCaves$getDistanceFromSpawn();

    @Accessor("dimensions")
    List<String> tfcCaves$getDimensions();
}
