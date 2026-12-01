package com.tfccavesbridge.mixin;

import com.tfccavesbridge.CaveBridgeHelper;
import com.tfccavesbridge.RegionBiomeSourceBridge;
import com.tfccavesbridge.TFCCavesBridgeMod;
import it.unimi.dsi.fastutil.ints.IntSet;
import net.dries007.tfc.world.NoopClimateSampler;
import net.dries007.tfc.world.TFCChunkGenerator;
import net.dries007.tfc.world.biome.BiomeExtension;
import net.dries007.tfc.world.biome.BiomeSourceExtension;
import net.dries007.tfc.world.biome.TFCBiomes;
import net.dries007.tfc.world.chunkdata.ChunkDataProvider;
import net.minecraft.Util;
import net.minecraft.core.HolderSet;
import net.minecraft.server.level.ChunkMap;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.server.level.WorldGenRegion;
import net.minecraft.world.level.LevelAccessor;
import net.minecraft.world.level.StructureManager;
import net.minecraft.world.level.biome.Biome;
import net.minecraft.world.level.chunk.ChunkAccess;
import net.minecraft.world.level.levelgen.RandomState;
import net.minecraft.world.level.levelgen.blending.Blender;
import net.minecraft.world.level.levelgen.placement.PlacedFeature;
import org.jetbrains.annotations.Nullable;
import org.spongepowered.asm.mixin.Final;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.Shadow;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.Redirect;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfoReturnable;

import java.util.List;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.Executor;

@Mixin(TFCChunkGenerator.class)
public abstract class TFCChunkGeneratorMixin {

    @Shadow(remap = false)
    @Final
    private BiomeSourceExtension customBiomeSource;

    @Shadow(remap = false)
    private ChunkDataProvider chunkDataProvider;

    @Inject(method = "initRandomState", at = @At("TAIL"), remap = false)
    private void tfcCaves$initBridgeSeed(ChunkMap chunkMap, ServerLevel level, CallbackInfo ci) {
        if (this.customBiomeSource instanceof RegionBiomeSourceBridge bridge) {
            bridge.tfcCaves$setSeedAndDimension(level.getSeed(), level.dimension());
            TFCCavesBridgeMod.LOGGER.info(
                    "[TFC Alex's Caves Bridge] Bound RegionBiomeSource for dimension {} (seed={})",
                    level.dimension().location(),
                    level.getSeed()
            );
        }
    }

    @Inject(method = "createBiomes", at = @At("HEAD"), cancellable = true)
    private void tfcCaves$fill3DBiomes(
            Executor executor,
            RandomState state,
            Blender legacyTerrainBlender,
            StructureManager structureFeatureManager,
            ChunkAccess chunk,
            CallbackInfoReturnable<CompletableFuture<ChunkAccess>> cir
    ) {
        cir.setReturnValue(CompletableFuture.supplyAsync(() -> {
            this.chunkDataProvider.get(chunk);
            chunk.fillBiomesFromNoise(
                    (quartX, quartY, quartZ, sampler) -> this.customBiomeSource.self().getNoiseBiome(quartX, quartY, quartZ, sampler),
                    NoopClimateSampler.INSTANCE
            );
            return chunk;
        }, Util.backgroundExecutor()));
    }

    @Redirect(
            method = "applyBiomeDecoration",
            at = @At(
                    value = "INVOKE",
                    target = "Lnet/dries007/tfc/world/biome/TFCBiomes;getExtensionOrThrow(Lnet/minecraft/world/level/LevelAccessor;Lnet/minecraft/world/level/biome/Biome;)Lnet/dries007/tfc/world/biome/BiomeExtension;",
                    remap = false
            )
    )
    @Nullable
    private BiomeExtension tfcCaves$allowNonTfcBiomes(LevelAccessor level, Biome biome) {
        return TFCBiomes.getExtension(level, biome);
    }

    @Redirect(
            method = "applyBiomeDecoration",
            at = @At(
                    value = "INVOKE",
                    target = "Lnet/dries007/tfc/world/biome/BiomeExtension;getFlattenedFeatures(Lnet/minecraft/world/level/biome/Biome;)Ljava/util/List;",
                    remap = false
            )
    )
    private List<HolderSet<PlacedFeature>> tfcCaves$fallbackFeatures(@Nullable BiomeExtension extension, Biome biome) {
        if (extension == null) {
            return biome.getGenerationSettings().features();
        }
        return extension.getFlattenedFeatures(biome);
    }

    @Redirect(
            method = "applyBiomeDecoration",
            at = @At(
                    value = "INVOKE",
                    target = "Lit/unimi/dsi/fastutil/ints/IntSet;add(I)Z",
                    remap = false
            )
    )
    private boolean tfcCaves$guardMissingFeatureIndex(IntSet set, int index) {
        if (index < 0) {
            return false;
        }
        return set.add(index);
    }

    @Inject(method = "buildSurface", at = @At("TAIL"))
    private void tfcCaves$applySubterraneanSurface(
            WorldGenRegion level,
            StructureManager structureFeatureManager,
            RandomState state,
            ChunkAccess chunk,
            CallbackInfo ci
    ) {
        CaveBridgeHelper.applyCaveSurface(chunk);
    }
}
