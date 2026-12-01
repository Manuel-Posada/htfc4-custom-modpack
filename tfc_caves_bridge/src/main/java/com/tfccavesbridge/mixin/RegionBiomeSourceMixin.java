package com.tfccavesbridge.mixin;

import com.github.alexmodguy.alexscaves.server.level.biome.ACBiomeRegistry;
import com.tfccavesbridge.CaveBridgeHelper;
import com.tfccavesbridge.RegionBiomeSourceBridge;
import net.dries007.tfc.world.biome.BiomeExtension;
import net.dries007.tfc.world.biome.BiomeSourceExtension;
import net.dries007.tfc.world.biome.RegionBiomeSource;
import net.dries007.tfc.world.layer.framework.ConcurrentArea;
import net.minecraft.core.Holder;
import net.minecraft.core.HolderGetter;
import net.minecraft.resources.ResourceKey;
import net.minecraft.world.level.Level;
import net.minecraft.world.level.biome.Biome;
import net.minecraft.world.level.biome.Climate;
import org.jetbrains.annotations.Nullable;
import org.spongepowered.asm.mixin.Final;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.Shadow;
import org.spongepowered.asm.mixin.Unique;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfoReturnable;

import java.util.Optional;
import java.util.stream.Stream;

@Mixin(RegionBiomeSource.class)
public abstract class RegionBiomeSourceMixin implements RegionBiomeSourceBridge {

    @Shadow(remap = false)
    @Final
    private HolderGetter<Biome> biomeRegistry;

    @Shadow(remap = false)
    private ConcurrentArea<BiomeExtension> biomeLayer;

    @Unique
    private long tfcCaves$seed = 0L;

    @Unique
    private boolean tfcCaves$hasSeed = false;

    @Unique
    @Nullable
    private ResourceKey<Level> tfcCaves$dimension = null;

    @Override
    public void tfcCaves$setSeedAndDimension(long seed, ResourceKey<Level> dimension) {
        this.tfcCaves$seed = seed;
        this.tfcCaves$hasSeed = true;
        this.tfcCaves$dimension = dimension;
    }

    @Override
    public long tfcCaves$getSeed() {
        return this.tfcCaves$seed;
    }

    @Override
    @Nullable
    public ResourceKey<Level> tfcCaves$getDimension() {
        return this.tfcCaves$dimension;
    }

    @Override
    public boolean tfcCaves$isReady() {
        return this.tfcCaves$hasSeed && this.biomeLayer != null;
    }

    @Inject(method = "collectPossibleBiomes", at = @At("RETURN"), cancellable = true)
    private void tfcCaves$appendAlexsCavesBiomes(CallbackInfoReturnable<Stream<Holder<Biome>>> cir) {
        Stream<Holder<Biome>> acBiomes = ACBiomeRegistry.ALEXS_CAVES_BIOMES.stream()
                .map(biomeRegistry::get)
                .filter(Optional::isPresent)
                .map(Optional::get);
        cir.setReturnValue(Stream.concat(cir.getReturnValue(), acBiomes));
    }

    @Inject(method = "copy", at = @At("RETURN"), remap = false)
    private void tfcCaves$copySeedAndDim(CallbackInfoReturnable<BiomeSourceExtension> cir) {
        if (this.tfcCaves$hasSeed && cir.getReturnValue() instanceof RegionBiomeSourceBridge copyBridge) {
            copyBridge.tfcCaves$setSeedAndDimension(this.tfcCaves$seed, this.tfcCaves$dimension);
        }
    }

    @Inject(method = "getNoiseBiome", at = @At("HEAD"), cancellable = true)
    private void tfcCaves$injectSubterraneanBiome(int quartX, int quartY, int quartZ, @Nullable Climate.Sampler sampler, CallbackInfoReturnable<Holder<Biome>> cir) {
        if (!this.tfcCaves$hasSeed || this.biomeLayer == null) {
            return;
        }
        Holder<Biome> caveBiome = CaveBridgeHelper.getCaveBiomeForTFC(
                (RegionBiomeSource) (Object) this,
                this.biomeRegistry,
                quartX,
                quartY,
                quartZ,
                this.tfcCaves$seed,
                this.tfcCaves$dimension
        );
        if (caveBiome != null) {
            cir.setReturnValue(caveBiome);
        }
    }
}
