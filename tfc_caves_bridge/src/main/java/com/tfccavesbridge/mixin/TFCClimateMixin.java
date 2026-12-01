package com.tfccavesbridge.mixin;

import com.tfccavesbridge.CaveBridgeHelper;
import net.dries007.tfc.util.climate.Climate;
import net.minecraft.core.BlockPos;
import net.minecraft.world.level.Level;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfoReturnable;

@Mixin(value = Climate.class, remap = false)
public abstract class TFCClimateMixin {
    @Inject(method = "getTemperature(Lnet/minecraft/world/level/Level;Lnet/minecraft/core/BlockPos;)F", at = @At("HEAD"), cancellable = true)
    private static void tfcCaves$overrideCaveTemp(Level level, BlockPos pos, CallbackInfoReturnable<Float> cir) {
        Float override = CaveBridgeHelper.getCaveTemperatureOverride(level, pos);
        if (override != null) {
            cir.setReturnValue(override);
        }
    }

    @Inject(method = "getTemperature(Lnet/minecraft/world/level/Level;Lnet/minecraft/core/BlockPos;JI)F", at = @At("HEAD"), cancellable = true)
    private static void tfcCaves$overrideCaveTempCalendar(Level level, BlockPos pos, long calendarTick, int daysInMonth, CallbackInfoReturnable<Float> cir) {
        Float override = CaveBridgeHelper.getCaveTemperatureOverride(level, pos);
        if (override != null) {
            cir.setReturnValue(override);
        }
    }
}
