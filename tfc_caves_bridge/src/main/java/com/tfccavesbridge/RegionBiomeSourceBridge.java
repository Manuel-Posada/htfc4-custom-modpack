package com.tfccavesbridge;

import net.minecraft.resources.ResourceKey;
import net.minecraft.world.level.Level;

public interface RegionBiomeSourceBridge {
    void tfcCaves$setSeedAndDimension(long seed, ResourceKey<Level> dimension);

    long tfcCaves$getSeed();

    ResourceKey<Level> tfcCaves$getDimension();

    boolean tfcCaves$isReady();
}
