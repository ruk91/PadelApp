import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function SummaryScreen() {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
            {/* Header */}
            <View className="flex-row items-center justify-between p-4 sticky top-0 bg-background-light/80 dark:bg-background-dark/80 z-10 border-b border-primary/5">
                <TouchableOpacity
                    onPress={() => router.back()}
                    className="h-10 w-10 items-center justify-center rounded-full hover:bg-primary/10 transition-colors"
                >
                    <MaterialIcons name="arrow-back-ios" size={20} className="text-slate-900 dark:text-slate-100 pr-1" />
                </TouchableOpacity>
                <Text className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    Match Summary
                </Text>
                <TouchableOpacity className="h-10 w-10 items-center justify-center rounded-full hover:bg-primary/10 transition-colors">
                    <MaterialIcons name="more-horiz" size={24} className="text-slate-900 dark:text-slate-100" />
                </TouchableOpacity>
            </View>

            <ScrollView className="flex-1 px-4" contentContainerStyle={{ paddingBottom: 100 }}>

                {/* Score Card */}
                <View className="relative overflow-hidden rounded-xl bg-slate-900 dark:bg-background-dark border border-primary/20 mt-2 mb-8" style={{ aspectRatio: 16 / 10 }}>
                    <View className="absolute inset-0 bg-primary/20" />
                    <View className="flex-1 items-center justify-center p-6 z-10">
                        <View className="px-3 py-1 rounded-full bg-primary/20 mb-4">
                            <Text className="text-blue-400 text-xs font-bold uppercase tracking-widest">Final Score</Text>
                        </View>
                        <Text className="text-5xl font-extrabold tracking-tighter text-white mb-2">6-4, 3-6, 7-5</Text>
                        <Text className="text-primary font-medium">Victory - Team Alpha</Text>
                    </View>
                </View>

                {/* Teams Matchup */}
                <View className="flex-row items-center justify-between mb-8 px-4">
                    <View className="items-center gap-2">
                        <View className="h-16 w-16 rounded-full bg-primary items-center justify-center border-4 border-primary/30">
                            <MaterialIcons name="groups" size={32} color="#fff" />
                        </View>
                        <Text className="font-bold text-sm text-slate-900 dark:text-slate-100">Team Alpha</Text>
                    </View>
                    <Text className="text-slate-500 font-bold text-lg italic">VS</Text>
                    <View className="items-center gap-2">
                        <View className="h-16 w-16 rounded-full bg-slate-200 dark:bg-slate-800 items-center justify-center border-4 border-slate-300 dark:border-slate-700/50">
                            <MaterialIcons name="groups" size={32} className="text-slate-400 dark:text-slate-400" />
                        </View>
                        <Text className="font-bold text-sm text-slate-500 dark:text-slate-400 opacity-60">Team Beta</Text>
                    </View>
                </View>

                {/* Stats Section */}
                <View className="space-y-6 gap-4">
                    <View className="flex-row items-center justify-between mb-2">
                        <Text className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Match Statistics</Text>
                        <MaterialIcons name="bar-chart" size={24} color="#007AFF" />
                    </View>

                    <View className="space-y-4 gap-4">

                        {/* Stat Row 1 */}
                        <View className="bg-primary/5 border border-primary/10 rounded-xl p-4">
                            <View className="flex-row justify-between mb-3 opacity-60">
                                <Text className="text-[10px] font-bold uppercase tracking-widest text-slate-900 dark:text-slate-100">Team Alpha</Text>
                                <Text className="text-[10px] font-bold uppercase tracking-widest text-slate-900 dark:text-slate-100">Winners</Text>
                                <Text className="text-[10px] font-bold uppercase tracking-widest text-slate-900 dark:text-slate-100">Team Beta</Text>
                            </View>
                            <View className="flex-row items-center gap-3">
                                <Text className="w-8 text-left font-bold text-primary">24</Text>
                                <View className="flex-1 h-2 rounded-full bg-slate-300 dark:bg-slate-800 flex-row overflow-hidden">
                                    <View className="bg-primary h-full" style={{ width: '65%' }} />
                                    <View className="bg-slate-400 dark:bg-slate-700 h-full" style={{ width: '35%' }} />
                                </View>
                                <Text className="w-8 text-right font-bold text-slate-500 dark:text-slate-400">12</Text>
                            </View>
                        </View>

                        {/* Stat Row 2 */}
                        <View className="bg-primary/5 border border-primary/10 rounded-xl p-4">
                            <View className="flex-row justify-between mb-3 opacity-60">
                                <Text className="text-[10px] font-bold uppercase tracking-widest text-slate-900 dark:text-slate-100">Team Alpha</Text>
                                <Text className="text-[10px] font-bold uppercase tracking-widest text-slate-900 dark:text-slate-100">Unforced Errors</Text>
                                <Text className="text-[10px] font-bold uppercase tracking-widest text-slate-900 dark:text-slate-100">Team Beta</Text>
                            </View>
                            <View className="flex-row items-center gap-3">
                                <Text className="w-8 text-left font-bold text-primary">18</Text>
                                <View className="flex-1 h-2 rounded-full bg-slate-300 dark:bg-slate-800 flex-row overflow-hidden">
                                    <View className="bg-primary h-full" style={{ width: '45%' }} />
                                    <View className="bg-slate-400 dark:bg-slate-700 h-full" style={{ width: '55%' }} />
                                </View>
                                <Text className="w-8 text-right font-bold text-slate-500 dark:text-slate-400">22</Text>
                            </View>
                        </View>

                        {/* Stat Row 3 */}
                        <View className="bg-primary/5 border border-primary/10 rounded-xl p-4">
                            <View className="flex-row justify-between mb-3 opacity-60">
                                <Text className="text-[10px] font-bold uppercase tracking-widest text-slate-900 dark:text-slate-100">Team Alpha</Text>
                                <Text className="text-[10px] font-bold uppercase tracking-widest text-slate-900 dark:text-slate-100">Service Aces</Text>
                                <Text className="text-[10px] font-bold uppercase tracking-widest text-slate-900 dark:text-slate-100">Team Beta</Text>
                            </View>
                            <View className="flex-row items-center gap-3">
                                <Text className="w-8 text-left font-bold text-primary">6</Text>
                                <View className="flex-1 h-2 rounded-full bg-slate-300 dark:bg-slate-800 flex-row overflow-hidden">
                                    <View className="bg-primary h-full" style={{ width: '60%' }} />
                                    <View className="bg-slate-400 dark:bg-slate-700 h-full" style={{ width: '40%' }} />
                                </View>
                                <Text className="w-8 text-right font-bold text-slate-500 dark:text-slate-400">4</Text>
                            </View>
                        </View>

                    </View>
                </View>

                {/* Buttons */}
                <View className="mt-10 mb-6 gap-3">
                    <TouchableOpacity className="w-full bg-primary flex-row items-center justify-center py-4 rounded-xl shadow-lg shadow-primary/30 active:scale-[0.98] transition-transform">
                        <MaterialIcons name="share" size={20} color="#fff" className="mr-2" />
                        <Text className="text-white font-bold text-base">Share Results</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => router.navigate('/')}
                        className="w-full bg-slate-200 dark:bg-slate-800 flex-row items-center justify-center py-4 rounded-xl active:scale-[0.98] transition-all"
                    >
                        <MaterialIcons name="home" size={20} className="text-slate-900 dark:text-slate-100 mr-2" />
                        <Text className="text-slate-900 dark:text-slate-100 font-bold text-base">Back to Home</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>

            {/* Synthetic Bottom Nav */}
            <View className="absolute bottom-0 w-full border-t border-slate-200 dark:border-slate-800 bg-background-light/95 dark:bg-background-dark/95 pb-8 pt-2 px-4 z-20">
                <View className="flex-row justify-around items-center w-full">
                    <TouchableOpacity className="items-center gap-1">
                        <MaterialIcons name="home" size={24} className="text-slate-500" />
                        <Text className="text-[10px] font-medium text-slate-500">Home</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="items-center gap-1">
                        <MaterialIcons name="emoji-events" size={24} className="text-primary" />
                        <Text className="text-[10px] font-medium text-primary">Matches</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="items-center gap-1">
                        <MaterialIcons name="calendar-month" size={24} className="text-slate-500" />
                        <Text className="text-[10px] font-medium text-slate-500">Tournaments</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="items-center gap-1">
                        <MaterialIcons name="person" size={24} className="text-slate-500" />
                        <Text className="text-[10px] font-medium text-slate-500">Profile</Text>
                    </TouchableOpacity>
                </View>
            </View>

        </SafeAreaView>
    );
}
