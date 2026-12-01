package com.tfccavesbridge;

import com.mojang.logging.LogUtils;
import net.minecraftforge.fml.common.Mod;
import org.slf4j.Logger;

@Mod(TFCCavesBridgeMod.MOD_ID)
public class TFCCavesBridgeMod {
    public static final String MOD_ID = "tfc_caves_bridge";
    public static final Logger LOGGER = LogUtils.getLogger();

    public TFCCavesBridgeMod() {
        LOGGER.info("[TFC Alex's Caves Bridge] Initialized - bridging Alex's Caves subterranean biomes into TFC Overworld.");
    }
}
