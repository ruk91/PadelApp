import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function MatchScreen() {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark font-display">
            {/* Header */}
            <View className="flex-row items-center justify-between px-4 py-4 border-b border-primary/10">
                <TouchableOpacity
                    onPress={() => router.back()}
                    className="p-2 rounded-full hover:bg-primary/10 transition-colors"
                >
                    <MaterialIcons name="close" size={24} className="text-slate-900 dark:text-slate-100" />
                </TouchableOpacity>
                <View className="items-center">
                    <Text className="text-sm font-medium text-primary uppercase tracking-widest">Padel Open 2024</Text>
                    <Text className="text-xs text-slate-400 uppercase tracking-tighter">Court 4 • Semi-Finals</Text>
                </View>
                <TouchableOpacity className="p-2 rounded-full hover:bg-primary/10 transition-colors">
                    <MaterialIcons name="settings" size={24} className="text-slate-900 dark:text-slate-100" />
                </TouchableOpacity>
            </View>

            {/* Set Scores Top Bar */}
            <View className="px-4 py-6">
                <View className="flex-row items-center justify-between gap-2 bg-primary/5 rounded-2xl p-4 border border-primary/10">

                    <View className="flex-1 items-center">
                        <Text className="text-[10px] text-slate-400 uppercase font-semibold mb-1">Team A</Text>
                        <View className="flex-row justify-center gap-4">
                            <Text className="text-2xl font-bold text-slate-900 dark:text-slate-100">6</Text>
                            <Text className="text-2xl font-bold text-primary">2</Text>
                        </View>
                    </View>

                    <View className="h-10 w-[1px] bg-primary/20" />

                    <View className="flex-1 items-center">
                        <Text className="text-[10px] text-slate-400 uppercase font-semibold mb-1">Set Score</Text>
                        <View className="flex-row justify-center gap-2">
                            <View className="px-2 py-0.5 bg-primary/20 rounded">
                                <Text className="text-[10px] font-bold text-primary">Set 1</Text>
                            </View>
                            <View className="px-2 py-0.5 bg-primary rounded">
                                <Text className="text-[10px] font-bold text-white">Set 2</Text>
                            </View>
                        </View>
                    </View>

                    <View className="h-10 w-[1px] bg-primary/20" />

                    <View className="flex-1 items-center">
                        <Text className="text-[10px] text-slate-400 uppercase font-semibold mb-1">Team B</Text>
                        <View className="flex-row justify-center gap-4">
                            <Text className="text-2xl font-bold text-slate-900 dark:text-slate-100">4</Text>
                            <Text className="text-2xl font-bold text-primary">1</Text>
                        </View>
                    </View>
                </View>
            </View>

            {/* Main Score Area */}
            <View className="flex-1 px-4 pb-8 justify-between">

                {/* Game Points */}
                <View className="flex-row items-center justify-between py-6">
                    <View className="flex-1 items-center">
                        <Text className="text-[10px] text-slate-500 mb-2 font-bold tracking-widest">TEAM A</Text>
                        <Text className="text-[80px] font-bold text-slate-900 dark:text-slate-100 tracking-tighter">30</Text>
                        <View className="mt-4 flex-row gap-1.5">
                            <View className="w-2.5 h-2.5 rounded-full bg-primary shadow-sm shadow-primary/50" />
                            <View className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-800" />
                        </View>
                    </View>

                    <View className="items-center justify-center">
                        <View className="px-4 py-1.5 bg-primary/10 rounded-full border border-primary/30 mb-6">
                            <Text className="text-[10px] font-black text-primary tracking-[0.2em]">DEUCE</Text>
                        </View>
                        <View className="items-center gap-2">
                            <View className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                            <View className="w-1.5 h-1.5 rounded-full bg-primary/30" />
                            <View className="w-1.5 h-1.5 rounded-full bg-primary/20" />
                        </View>
                    </View>

                    <View className="flex-1 items-center">
                        <Text className="text-[10px] text-slate-500 mb-2 font-bold tracking-widest">TEAM B</Text>
                        <Text className="text-[80px] font-bold text-slate-900 dark:text-slate-100 tracking-tighter">40</Text>
                        <View className="mt-4 flex-row gap-1.5">
                            <View className="w-2.5 h-2.5 rounded-full bg-primary shadow-sm shadow-primary/50" />
                            <View className="w-2.5 h-2.5 rounded-full bg-primary shadow-sm shadow-primary/50" />
                        </View>
                    </View>
                </View>

                {/* Big Tap Area */}
                <View className="flex-row gap-4 h-64 mt-4">
                    <TouchableOpacity className="flex-1 items-center justify-center bg-primary/10 border-2 border-primary/20 rounded-3xl active:scale-95 transition-all">
                        <MaterialIcons name="add-circle" size={60} color="#007AFF" className="mb-2" />
                        <Text className="text-[10px] font-bold text-primary uppercase tracking-[0.15em]">Team A Score</Text>
                        <Text className="text-[10px] font-bold text-primary uppercase tracking-[0.15em] opacity-0 text-center">To Match Line</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => router.push('/summary')}
                        className="flex-1 items-center justify-center bg-primary border-2 border-primary rounded-3xl shadow-lg shadow-primary/30 active:scale-95 transition-all"
                    >
                        <MaterialIcons name="add-circle" size={60} color="#fff" className="mb-2" />
                        <Text className="text-[10px] font-bold text-white uppercase tracking-[0.15em] text-center">Team B Score</Text>
                        <Text className="text-[10px] font-bold text-white uppercase tracking-[0.15em] text-center opacity-60">(End Match)</Text>
                    </TouchableOpacity>
                </View>

                {/* Lower Actions */}
                <View className="flex-row items-center justify-between mt-10">
                    <TouchableOpacity className="flex-row items-center gap-2 px-6 py-4 bg-slate-200 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-2xl">
                        <MaterialIcons name="undo" size={20} className="text-slate-600 dark:text-slate-400" />
                        <Text className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-widest">Undo</Text>
                    </TouchableOpacity>

                    <View className="flex-row items-center gap-3">
                        <View className="flex-row items-center gap-2 px-5 py-3 bg-primary/10 border border-primary/30 rounded-2xl">
                            <MaterialIcons name="stars" size={18} color="#007AFF" />
                            <Text className="text-[10px] font-bold text-primary uppercase tracking-widest">Golden Point</Text>
                        </View>
                        <TouchableOpacity className="p-4 bg-slate-200 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-2xl">
                            <MaterialIcons name="more-horiz" size={24} className="text-slate-700 dark:text-slate-300" />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            {/* Synthetic Bottom Nav */}
            <View className="flex-row justify-around items-center px-4 py-6 bg-slate-100 dark:bg-background-dark border-t border-slate-200 dark:border-white/5">
                <TouchableOpacity className="items-center gap-1.5">
                    <MaterialIcons name="sports-tennis" size={24} className="text-slate-500" />
                    <Text className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Match</Text>
                </TouchableOpacity>
                <TouchableOpacity className="items-center gap-1.5">
                    <MaterialIcons name="analytics" size={24} className="text-primary" />
                    <Text className="text-[10px] font-bold text-primary uppercase tracking-tighter">Stats</Text>
                </TouchableOpacity>
                <TouchableOpacity className="items-center gap-1.5">
                    <MaterialIcons name="history" size={24} className="text-slate-500" />
                    <Text className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">History</Text>
                </TouchableOpacity>
                <TouchableOpacity className="items-center gap-1.5">
                    <MaterialIcons name="person" size={24} className="text-slate-500" />
                    <Text className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Players</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
