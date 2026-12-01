package com.tfccavesbridge;

import com.github.alexmodguy.alexscaves.server.block.ACBlockRegistry;
import com.github.alexmodguy.alexscaves.server.config.BiomeGenerationConfig;
import com.github.alexmodguy.alexscaves.server.config.BiomeGenerationNoiseCondition;
import com.github.alexmodguy.alexscaves.server.level.biome.ACBiomeRarity;
import com.github.alexmodguy.alexscaves.server.level.biome.ACBiomeRegistry;
import com.github.alexmodguy.alexscaves.server.level.biome.BiomeSourceAccessor;
import com.github.alexmodguy.alexscaves.server.misc.VoronoiGenerator;
import com.tfccavesbridge.mixin.BiomeGenerationNoiseConditionAccessor;
import net.dries007.tfc.world.biome.BiomeExtension;
import net.dries007.tfc.world.biome.RegionBiomeSource;
import net.minecraft.core.BlockPos;
import net.minecraft.core.Holder;
import net.minecraft.core.HolderGetter;
import net.minecraft.core.QuartPos;
import net.minecraft.core.registries.Registries;
import net.minecraft.resources.ResourceKey;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.tags.BlockTags;
import net.minecraft.tags.TagKey;
import net.minecraft.world.level.ChunkPos;
import net.minecraft.world.level.Level;
import net.minecraft.world.level.biome.Biome;
import net.minecraft.world.level.block.Block;
import net.minecraft.world.level.block.Blocks;
import net.minecraft.world.level.block.state.BlockState;
import net.minecraft.world.level.chunk.ChunkAccess;
import net.minecraft.world.level.chunk.LevelChunkSection;
import net.minecraft.world.phys.Vec3;

import javax.annotation.Nullable;
import java.util.List;
import java.util.Map;
import java.util.Optional;

public final class CaveBridgeHelper {
    private static final int MAX_CAVE_BLOCK_Y = 44;
    private static final int LAND_CAVE_MAX_Y = 36;
    private static final int DEEP_CAVE_MAX_Y = 34;
    private static final TagKey<Block> TFC_RAW_ROCK = TagKey.create(Registries.BLOCK, new ResourceLocation("tfc", "rock/raw"));

    private CaveBridgeHelper() {}

    @Nullable
    public static Holder<Biome> getCaveBiomeForTFC(
            RegionBiomeSource source,
            HolderGetter<Biome> biomeRegistry,
            int quartX,
            int quartY,
            int quartZ,
            long seed,
            @Nullable ResourceKey<Level> dimension
    ) {
        if (dimension == null || !Level.OVERWORLD.equals(dimension)) {
            return null;
        }

        int blockY = QuartPos.toBlock(quartY);
        if (blockY > MAX_CAVE_BLOCK_Y || blockY < -64) {
            return null;
        }

        VoronoiGenerator.VoronoiInfo voronoiInfo = ACBiomeRarity.getRareBiomeInfoForQuad(seed, quartX, quartZ);
        if (voronoiInfo == null) {
            return null;
        }

        int foundRarityOffset = ACBiomeRarity.getRareBiomeOffsetId(voronoiInfo);
        String dimName = dimension.location().toString();
        long blockX = QuartPos.toBlock(quartX);
        long blockZ = QuartPos.toBlock(quartZ);
        long distSq = blockX * blockX + blockZ * blockZ;

        for (Map.Entry<ResourceKey<Biome>, BiomeGenerationNoiseCondition> entry : BiomeGenerationConfig.BIOMES.entrySet()) {
            BiomeGenerationNoiseCondition condition = entry.getValue();
            if (condition.isDisabledCompletely() || foundRarityOffset != condition.getRarityOffset()) {
                continue;
            }

            BiomeGenerationNoiseConditionAccessor acc = (BiomeGenerationNoiseConditionAccessor) (Object) condition;
            List<String> dims = acc.tfcCaves$getDimensions();
            if (dims == null || !dims.contains(dimName)) {
                continue;
            }

            long minDist = acc.tfcCaves$getDistanceFromSpawn();
            if (distSq < minDist * minDist) {
                continue;
            }

            ResourceKey<Biome> biomeKey = entry.getKey();
            boolean isAbyssal = ACBiomeRegistry.ABYSSAL_CHASM.equals(biomeKey);
            boolean isDeepTier = ACBiomeRegistry.TOXIC_CAVES.equals(biomeKey) || ACBiomeRegistry.FORLORN_HOLLOWS.equals(biomeKey);

            int maxY = isAbyssal ? MAX_CAVE_BLOCK_Y : (isDeepTier ? DEEP_CAVE_MAX_Y : LAND_CAVE_MAX_Y);
            if (blockY > maxY) {
                continue;
            }

            Vec3 center = ACBiomeRarity.getRareBiomeCenter(voronoiInfo);
            if (center == null) {
                continue;
            }

            int centerQuartX = (int) Math.floor(center.x);
            int centerQuartZ = (int) Math.floor(center.z);
            BiomeExtension centerExt;
            try {
                centerExt = source.getBiomeExtensionNoRiver(centerQuartX, centerQuartZ);
            } catch (Throwable t) {
                return null;
            }
            if (centerExt == null) {
                return null;
            }

            String surfacePath = centerExt.key().location().getPath();
            boolean isOceanSurface = surfacePath.contains("ocean");
            boolean isDeepOcean = surfacePath.contains("deep_ocean");
            boolean isShore = surfacePath.contains("shore") || surfacePath.contains("beach");

            if (isAbyssal) {
                if (!isDeepOcean) {
                    continue;
                }
            } else {
                if (isOceanSurface || isShore) {
                    continue;
                }
            }

            Holder<Biome> holder = resolveBiomeHolder(source, biomeRegistry, biomeKey);
            if (holder != null) {
                return holder;
            }
        }

        return null;
    }

    @Nullable
    private static Holder<Biome> resolveBiomeHolder(
            RegionBiomeSource source,
            HolderGetter<Biome> biomeRegistry,
            ResourceKey<Biome> key
    ) {
        if (source instanceof BiomeSourceAccessor accessor) {
            Map<ResourceKey<Biome>, Holder<Biome>> map = accessor.getResourceKeyMap();
            if (map != null) {
                Holder<Biome> mapped = map.get(key);
                if (mapped != null) {
                    return mapped;
                }
            }
        }
        Optional<Holder.Reference<Biome>> opt = biomeRegistry.get(key);
        return opt.orElse(null);
    }

    public static boolean isAlexsCavesBiome(Holder<Biome> holder) {
        return holder.unwrapKey()
                .map(key -> "alexscaves".equals(key.location().getNamespace()))
                .orElse(false);
    }

    @Nullable
    public static Float getCaveTemperatureOverride(Level level, BlockPos pos) {
        if (level == null || pos == null || pos.getY() > MAX_CAVE_BLOCK_Y) {
            return null;
        }
        if (!Level.OVERWORLD.equals(level.dimension()) || !level.isLoaded(pos)) {
            return null;
        }
        Holder<Biome> biome = level.getBiome(pos);
        if (!isAlexsCavesBiome(biome)) {
            return null;
        }
        if (biome.is(ACBiomeRegistry.PRIMORDIAL_CAVES)) {
            return 28.0F;
        }
        if (biome.is(ACBiomeRegistry.TOXIC_CAVES)) {
            return 22.0F;
        }
        if (biome.is(ACBiomeRegistry.CANDY_CAVITY)) {
            return 19.0F;
        }
        if (biome.is(ACBiomeRegistry.FORLORN_HOLLOWS)) {
            return 12.0F;
        }
        if (biome.is(ACBiomeRegistry.MAGNETIC_CAVES)) {
            return 7.0F;
        }
        if (biome.is(ACBiomeRegistry.ABYSSAL_CHASM)) {
            return 4.0F;
        }
        return null;
    }

    public static void applyCaveSurface(ChunkAccess chunk) {
        int minY = chunk.getMinBuildHeight();
        int bedrockLimit = minY + 5;
        LevelChunkSection[] sections = chunk.getSections();

        boolean hasAnyCaveSection = false;
        for (int s = 0; s < sections.length; s++) {
            int sectionMinY = chunk.getSectionYFromSectionIndex(s) << 4;
            if (sectionMinY > MAX_CAVE_BLOCK_Y) {
                break;
            }
            LevelChunkSection section = sections[s];
            if (section != null && !section.hasOnlyAir() && section.getBiomes().maybeHas(CaveBridgeHelper::isAlexsCavesBiome)) {
                hasAnyCaveSection = true;
                break;
            }
        }

        if (!hasAnyCaveSection) {
            return;
        }

        ChunkPos chunkPos = chunk.getPos();
        int baseX = chunkPos.getMinBlockX();
        int baseZ = chunkPos.getMinBlockZ();
        BlockPos.MutableBlockPos pos = new BlockPos.MutableBlockPos();

        for (int s = 0; s < sections.length; s++) {
            int sectionMinY = chunk.getSectionYFromSectionIndex(s) << 4;
            if (sectionMinY > MAX_CAVE_BLOCK_Y) {
                break;
            }
            LevelChunkSection section = sections[s];
            if (section == null || section.hasOnlyAir() || !section.getBiomes().maybeHas(CaveBridgeHelper::isAlexsCavesBiome)) {
                continue;
            }

            int startY = Math.max(sectionMinY, bedrockLimit);
            int endY = Math.min(sectionMinY + 15, MAX_CAVE_BLOCK_Y);

            for (int lx = 0; lx < 16; lx++) {
                int wx = baseX + lx;
                int qx = QuartPos.fromBlock(wx);
                for (int lz = 0; lz < 16; lz++) {
                    int wz = baseZ + lz;
                    int qz = QuartPos.fromBlock(wz);

                    for (int y = startY; y <= endY; y++) {
                        pos.set(wx, y, wz);
                        BlockState current = chunk.getBlockState(pos);
                        if (!isReplaceableRock(current)) {
                            continue;
                        }

                        Holder<Biome> biome = chunk.getNoiseBiome(qx, QuartPos.fromBlock(y), qz);
                        if (!isAlexsCavesBiome(biome)) {
                            continue;
                        }

                        BlockState replacement = pickReplacementBlock(biome, wx, y, wz);
                        if (replacement != null) {
                            chunk.setBlockState(pos, replacement, false);
                        }
                    }
                }
            }
        }
    }

    private static boolean isReplaceableRock(BlockState state) {
        if (state.isAir() || state.is(Blocks.BEDROCK) || !state.getFluidState().isEmpty()) {
            return false;
        }
        return state.is(TFC_RAW_ROCK) || state.is(BlockTags.BASE_STONE_OVERWORLD);
    }

    @Nullable
    private static BlockState pickReplacementBlock(Holder<Biome> biome, int x, int y, int z) {
        if (biome.is(ACBiomeRegistry.MAGNETIC_CAVES)) {
            int band = Math.floorMod(x * 3 + y * 5 + z * 7, 97);
            if (band == 0) {
                return ACBlockRegistry.ENERGIZED_GALENA_SCARLET.get().defaultBlockState();
            } else if (band == 1) {
                return ACBlockRegistry.ENERGIZED_GALENA_AZURE.get().defaultBlockState();
            } else if (band == 2) {
                return ACBlockRegistry.ENERGIZED_GALENA_NEUTRAL.get().defaultBlockState();
            }
            return ACBlockRegistry.GALENA.get().defaultBlockState();
        }
        if (biome.is(ACBiomeRegistry.PRIMORDIAL_CAVES)) {
            if (Math.floorMod(y, 18) == 0) {
                return Blocks.SANDSTONE.defaultBlockState();
            }
            return ACBlockRegistry.LIMESTONE.get().defaultBlockState();
        }
        if (biome.is(ACBiomeRegistry.TOXIC_CAVES)) {
            return ACBlockRegistry.RADROCK.get().defaultBlockState();
        }
        if (biome.is(ACBiomeRegistry.ABYSSAL_CHASM)) {
            return ACBlockRegistry.ABYSSMARINE.get().defaultBlockState();
        }
        if (biome.is(ACBiomeRegistry.FORLORN_HOLLOWS)) {
            int hash = Math.floorMod((x >> 2) * 31 + (y >> 2) * 17 + (z >> 2) * 13, 11);
            if (hash < 2) {
                return ACBlockRegistry.COPROLITH.get().defaultBlockState();
            }
            return ACBlockRegistry.GUANOSTONE.get().defaultBlockState();
        }
        if (biome.is(ACBiomeRegistry.CANDY_CAVITY)) {
            if (Math.floorMod(y, 10) < 2) {
                return ACBlockRegistry.BLOCK_OF_CHOCOLATE.get().defaultBlockState();
            }
            return ACBlockRegistry.CAKE_LAYER.get().defaultBlockState();
        }
        return null;
    }
}
