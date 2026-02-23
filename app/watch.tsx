import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function WatchScreen() {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark items-center justify-center p-4">

            {/* Back button for mobile navigation */}
            <TouchableOpacity
                onPress={() => router.back()}
                className="absolute top-12 left-6 p-2 rounded-full bg-slate-200 dark:bg-slate-800 z-20"
            >
                <MaterialIcons name="arrow-back" size={24} className="text-slate-900 dark:text-slate-100" />
            </TouchableOpacity>

            {/* Watch Face Container */}
            <View className="relative w-[320px] h-[390px] bg-black border-[8px] border-slate-800 rounded-[48px] overflow-hidden shadow-2xl flex-col">

                {/* Status Bar */}
                <View className="flex-row justify-between items-center px-6 pt-4 pb-2 z-10">
                    <Text className="text-xs font-bold text-slate-400">14:02</Text>
                    <View className="flex-row items-center gap-1">
                        <MaterialIcons name="battery-full" size={16} color="#3b82f6" />
                    </View>
                </View>

                {/* Set Indicator */}
                <View className="items-center py-1 z-10">
                    <View className="bg-primary/20 px-2 py-0.5 rounded-full">
                        <Text className="text-[#60a5fa] text-[10px] font-bold tracking-widest uppercase">Set 1</Text>
                    </View>
                </View>

                {/* Scoring Area */}
                <View className="flex-1 flex-col mt-2 px-2 pb-4">

                    {/* Team A Button */}
                    <TouchableOpacity className="flex-1 rounded-t-xl mb-1 bg-slate-900/50 items-center justify-center active:bg-primary/30 transition-colors">
                        <Text className="text-[10px] uppercase tracking-tighter text-slate-400 mb-1">Team A</Text>
                        <Text className="text-6xl font-black text-primary leading-none">40</Text>
                    </TouchableOpacity>

                    {/* Divider & Sets info */}
                    <View className="h-px w-full bg-slate-800 relative my-[1px] z-20">
                        <View className="absolute inset-0 items-center justify-center -top-4 bottom-0">
                            <View className="bg-black px-3 py-1 border border-slate-800 rounded-full flex-row gap-3">
                                <Text className="text-[10px] font-bold text-slate-300">S1: 5-3</Text>
                                <Text className="text-[10px] font-bold text-slate-600">|</Text>
                                <Text className="text-[10px] font-bold text-slate-300">S2: 0-0</Text>
                            </View>
                        </View>
                    </View>

                    {/* Team B Button */}
                    <TouchableOpacity className="flex-1 rounded-b-xl mt-1 bg-slate-900/50 items-center justify-center active:bg-primary/30 transition-colors">
                        <Text className="text-6xl font-black text-primary leading-none">15</Text>
                        <Text className="text-[10px] uppercase tracking-tighter text-slate-400 mt-1">Team B</Text>
                    </TouchableOpacity>
                </View>

                {/* Undo Action */}
                <View className="pb-6 pt-2 items-center">
                    <TouchableOpacity className="flex-row items-center gap-2 px-4 py-2 bg-slate-900 rounded-full border border-slate-800/50 active:scale-95 transition-transform">
                        <MaterialIcons name="undo" size={14} color="#3b82f6" />
                        <Text className="text-[10px] font-bold text-slate-100 uppercase tracking-widest">Undo</Text>
                    </TouchableOpacity>
                </View>

                {/* Inner Border Overlay mimicking glass */}
                <View className="absolute inset-0 pointer-events-none border border-white/5 rounded-[40px]" />
            </View>

            <View className="absolute bottom-10 opacity-40 pointer-events-none items-center">
                <Text className="text-slate-500 text-sm font-medium">Smartwatch Scoring Interface</Text>
                <Text className="text-slate-600 text-xs mt-1">Vibrant Blue Theme • High Contrast</Text>
            </View>

        </SafeAreaView>
    );
}
