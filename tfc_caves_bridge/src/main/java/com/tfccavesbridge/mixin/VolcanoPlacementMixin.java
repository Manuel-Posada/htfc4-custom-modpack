package com.tfccavesbridge.mixin;

import net.dries007.tfc.world.biome.TFCBiomes;
import net.dries007.tfc.world.placement.VolcanoPlacement;
import net.minecraft.core.BlockPos;
import net.minecraft.util.RandomSource;
import net.minecraft.world.level.biome.Biome;
import net.minecraft.world.level.levelgen.placement.PlacementContext;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfoReturnable;

import java.util.stream.Stream;

@Mixin(VolcanoPlacement.class)
public abstract class VolcanoPlacementMixin {
    @Inject(method = "getPositions", at = @At("HEAD"), cancellable = true)
    private void tfcCaves$skipNonTfcBiome(PlacementContext context, RandomSource random, BlockPos pos, CallbackInfoReturnable<Stream<BlockPos>> cir) {
        Biome biome = context.getLevel().getBiome(pos).value();
        if (!TFCBiomes.hasExtension(context.getLevel(), biome)) {
            cir.setReturnValue(Stream.empty());
        }
    }
}
