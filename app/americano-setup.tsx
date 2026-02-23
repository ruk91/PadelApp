import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function AmericanoSetupScreen() {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
            {/* Header */}
            <View className="flex-row items-center justify-between px-4 py-4 border-b border-primary/10">
                <TouchableOpacity
                    onPress={() => router.back()}
                    className="h-10 w-10 items-center justify-center rounded-full bg-primary/10"
                >
                    <MaterialIcons name="arrow-back-ios" size={20} className="text-primary pr-1" />
                </TouchableOpacity>
                <Text className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    Americano Setup
                </Text>
                <TouchableOpacity className="h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <MaterialIcons name="help-outline" size={24} className="text-primary" />
                </TouchableOpacity>
            </View>

            <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 160 }}>

                {/* Match Settings */}
                <View className="p-4 space-y-6">
                    <View className="flex-row items-center gap-2 mb-2">
                        <MaterialIcons name="settings" size={20} className="text-primary" />
                        <Text className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Match Settings
                        </Text>
                    </View>

                    <View className="gap-4">
                        {/* Number of Players */}
                        <View>
                            <Text className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1 mb-2">Number of Players</Text>
                            <TouchableOpacity className="flex-row items-center justify-between bg-white dark:bg-primary/5 border border-slate-200 dark:border-primary/20 rounded-xl px-4 py-4">
                                <Text className="text-slate-900 dark:text-slate-100">12 Players (Extended)</Text>
                                <MaterialIcons name="keyboard-arrow-down" size={24} className="text-primary" />
                            </TouchableOpacity>
                        </View>

                        {/* Total Points */}
                        <View>
                            <Text className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1 mb-2">Total Points per Match</Text>
                            <TouchableOpacity className="flex-row items-center justify-between bg-white dark:bg-primary/5 border border-slate-200 dark:border-primary/20 rounded-xl px-4 py-4">
                                <Text className="text-slate-900 dark:text-slate-100">32 Points</Text>
                                <MaterialIcons name="keyboard-arrow-down" size={24} className="text-primary" />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                {/* Player List */}
                <View className="p-4">
                    <View className="flex-row items-center justify-between mb-4">
                        <View className="flex-row items-center gap-2">
                            <MaterialIcons name="group" size={20} className="text-primary" />
                            <Text className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                Player List (12/12)
                            </Text>
                        </View>
                        <TouchableOpacity className="flex-row items-center gap-1 bg-primary/10 px-3 py-1 rounded-full">
                            <MaterialIcons name="star" size={14} className="text-primary" />
                            <Text className="text-xs font-bold text-primary">FAVORITES</Text>
                        </TouchableOpacity>
                    </View>

                    <View className="gap-3">
                        {/* Player 1 */}
                        <View className="flex-row items-center gap-3 bg-white dark:bg-primary/5 p-2 rounded-xl border border-slate-200 dark:border-primary/20">
                            <View className="h-10 w-10 rounded-lg bg-primary items-center justify-center">
                                <Text className="text-white font-bold">1</Text>
                            </View>
                            <TextInput
                                className="flex-1 text-slate-900 dark:text-slate-100 font-medium"
                                value="Alex Thompson"
                            />
                            <TouchableOpacity className="pr-2">
                                <MaterialIcons name="close" size={20} className="text-slate-400" />
                            </TouchableOpacity>
                        </View>

                        {/* Player 2 */}
                        <View className="flex-row items-center gap-3 bg-white dark:bg-primary/5 p-2 rounded-xl border border-slate-200 dark:border-primary/20">
                            <View className="h-10 w-10 rounded-lg bg-primary items-center justify-center">
                                <Text className="text-white font-bold">2</Text>
                            </View>
                            <TextInput
                                className="flex-1 text-slate-900 dark:text-slate-100 font-medium"
                                value="Sarah Miller"
                            />
                            <TouchableOpacity className="pr-2">
                                <MaterialIcons name="close" size={20} className="text-slate-400" />
                            </TouchableOpacity>
                        </View>

                        {/* Add Player Input */}
                        <View className="flex-row items-center gap-3 bg-white dark:bg-primary/5 p-2 rounded-xl border border-slate-200 dark:border-primary/20">
                            <View className="h-10 w-10 rounded-lg bg-primary items-center justify-center">
                                <Text className="text-white font-bold">3</Text>
                            </View>
                            <TextInput
                                className="flex-1 text-slate-900 dark:text-slate-100 font-medium italic opacity-60"
                                placeholder="Add player name..."
                                placeholderTextColor="#94a3b8"
                            />
                            <TouchableOpacity className="pr-2">
                                <MaterialIcons name="person-add" size={24} className="text-primary" />
                            </TouchableOpacity>
                        </View>

                        {/* Rest of players */}
                        <View className="py-4 items-center justify-center border-2 border-dashed border-primary/20 rounded-xl opacity-60 mt-2">
                            <MaterialIcons name="groups" size={32} className="text-primary/60 mb-1" />
                            <Text className="text-xs text-slate-900 dark:text-slate-100 font-medium">9 more players added</Text>
                        </View>
                    </View>
                </View>

                {/* Quick Estimate */}
                <View className="p-4">
                    <View className="bg-primary/10 border border-primary/30 rounded-2xl p-4 flex-row items-center gap-4">
                        <View className="w-12 h-12 bg-primary rounded-full items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.4)]">
                            <MaterialIcons name="bolt" size={28} color="#fff" />
                        </View>
                        <View>
                            <Text className="font-bold text-primary text-base">Quick Estimate</Text>
                            <Text className="text-sm text-slate-500 dark:text-slate-400">Approx. 66 matches • ~2.5 hours total time</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Fixed Bottom */}
            <View className="absolute bottom-0 left-0 right-0 bg-background-light dark:bg-background-dark border-t border-primary/10 pb-8 pt-4 px-4">
                <TouchableOpacity className="w-full bg-[#2563eb] py-4 rounded-2xl shadow-lg shadow-primary-dark/30 flex-row items-center justify-center gap-2">
                    <MaterialIcons name="auto-awesome" size={20} color="#fff" />
                    <Text className="text-white font-bold text-base tracking-wider">GENERATE SCHEDULE</Text>
                </TouchableOpacity>

                {/* Synthetic Bottom Nav to perfectly match design */}
                <View className="flex-row justify-around items-center mt-6">
                    <TouchableOpacity className="items-center gap-1">
                        <MaterialIcons name="home" size={24} className="text-primary" />
                        <Text className="text-[10px] font-bold text-primary">Home</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="items-center gap-1">
                        <MaterialIcons name="emoji-events" size={24} className="text-slate-400" />
                        <Text className="text-[10px] font-bold text-slate-400">History</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="items-center gap-1">
                        <MaterialIcons name="analytics" size={24} className="text-slate-400" />
                        <Text className="text-[10px] font-bold text-slate-400">Stats</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="items-center gap-1">
                        <MaterialIcons name="person" size={24} className="text-slate-400" />
                        <Text className="text-[10px] font-bold text-slate-400">Profile</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}
