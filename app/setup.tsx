import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function SetupScreen() {
    const router = useRouter();
    const [matchMode, setMatchMode] = useState('Regular');
    const [bestOf, setBestOf] = useState(3);
    const [goldenPoint, setGoldenPoint] = useState(true);

    return (
        <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
            {/* Header */}
            <View className="flex-row items-center px-4 py-2 border-b border-slate-200/20 dark:border-slate-800/20">
                <TouchableOpacity
                    onPress={() => router.back()}
                    className="h-10 w-10 items-center justify-center rounded-full hover:bg-primary/10 transition-colors"
                >
                    <MaterialIcons name="arrow-back-ios" size={20} className="text-slate-900 dark:text-slate-100" />
                </TouchableOpacity>
                <Text className="flex-1 text-center pr-10 text-lg font-bold text-slate-900 dark:text-slate-100">
                    Match Setup
                </Text>
            </View>

            {/* Segmented Control */}
            <View className="px-4 py-3">
                <View className="flex-row h-12 items-center rounded-xl bg-slate-200 dark:bg-primary/10 p-1 border border-slate-300 dark:border-primary/20">
                    <TouchableOpacity
                        onPress={() => setMatchMode('Regular')}
                        className={`flex-1 h-full items-center justify-center rounded-lg ${matchMode === 'Regular' ? 'bg-white dark:bg-primary shadow-sm' : ''}`}
                    >
                        <Text className={`text-sm font-semibold ${matchMode === 'Regular' ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-primary/70'}`}>
                            Regular
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => {
                            setMatchMode('Americano');
                            router.push('/americano-setup');
                        }}
                        className={`flex-1 h-full items-center justify-center rounded-lg ${matchMode === 'Americano' ? 'bg-white dark:bg-primary shadow-sm' : ''}`}
                    >
                        <Text className={`text-sm font-semibold ${matchMode === 'Americano' ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-primary/70'}`}>
                            Americano
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView className="flex-1 px-4" contentContainerStyle={{ paddingBottom: 120 }}>

                {/* Team A */}
                <View className="mt-4 mb-6">
                    <View className="flex-row items-center justify-between mb-3">
                        <Text className="text-primary text-sm font-bold uppercase tracking-wider">Team A</Text>
                        <Text className="text-xs text-slate-400 dark:text-primary/40 font-medium">Home Team</Text>
                    </View>
                    <View className="space-y-3 gap-3">
                        <PlayerRow title="Add Player 1" />
                        <PlayerRow title="Add Player 2" />
                    </View>
                </View>

                {/* Team B */}
                <View className="mb-6">
                    <View className="flex-row items-center justify-between mb-3">
                        <Text className="text-primary text-sm font-bold uppercase tracking-wider">Team B</Text>
                        <Text className="text-xs text-slate-400 dark:text-primary/40 font-medium">Away Team</Text>
                    </View>
                    <View className="space-y-3 gap-3">
                        <PlayerRow title="Add Player 3" />
                        <PlayerRow title="Add Player 4" />
                    </View>
                </View>

                {/* Match Settings */}
                <View className="mb-8">
                    <Text className="text-slate-900 dark:text-slate-100 text-lg font-bold mb-4">Match Settings</Text>
                    <View className="bg-slate-100 dark:bg-primary/5 border border-slate-200 dark:border-primary/10 rounded-xl overflow-hidden">

                        {/* Best of format */}
                        <View className="p-4 border-b border-slate-200 dark:border-primary/10">
                            <Text className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Match Format</Text>
                            <View className="flex-row gap-2">
                                <TouchableOpacity
                                    onPress={() => setBestOf(3)}
                                    className={`flex-1 py-2 px-3 rounded-lg border ${bestOf === 3 ? 'bg-primary border-primary' : 'border-slate-300 dark:border-primary/30'} items-center`}
                                >
                                    <Text className={`text-sm font-medium ${bestOf === 3 ? 'text-white' : 'text-slate-600 dark:text-primary/70'}`}>Best of 3</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => setBestOf(5)}
                                    className={`flex-1 py-2 px-3 rounded-lg border ${bestOf === 5 ? 'bg-primary border-primary' : 'border-slate-300 dark:border-primary/30'} items-center`}
                                >
                                    <Text className={`text-sm font-medium ${bestOf === 5 ? 'text-white' : 'text-slate-600 dark:text-primary/70'}`}>Best of 5</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Golden Point */}
                        <View className="p-4 flex-row items-center justify-between border-b border-slate-200 dark:border-primary/10">
                            <View className="flex-row items-center gap-3">
                                <View className="h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                                    <MaterialIcons name="stars" size={24} color="#007AFF" />
                                </View>
                                <View>
                                    <Text className="text-sm font-bold text-slate-900 dark:text-slate-100">Golden Point</Text>
                                    <Text className="text-xs text-slate-500 dark:text-slate-400">Sudden death at 40-40</Text>
                                </View>
                            </View>
                            <Switch
                                value={goldenPoint}
                                onValueChange={setGoldenPoint}
                                trackColor={{ false: '#64748b', true: '#007AFF' }}
                                thumbColor="#fff"
                            />
                        </View>

                        {/* Court Selection */}
                        <View className="p-4 flex-row items-center justify-between">
                            <View className="flex-row items-center gap-3">
                                <View className="h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                                    <MaterialIcons name="map" size={24} color="#007AFF" />
                                </View>
                                <View>
                                    <Text className="text-sm font-bold text-slate-900 dark:text-slate-100">Court Selection</Text>
                                    <Text className="text-xs text-slate-500 dark:text-slate-400">Padel Club Central</Text>
                                </View>
                            </View>
                            <MaterialIcons name="chevron-right" size={24} color="#94a3b8" />
                        </View>

                    </View>
                </View>

            </ScrollView>

            {/* Floating Start Button */}
            <View className="absolute bottom-6 left-6 right-6">
                <TouchableOpacity
                    onPress={() => router.push('/match')}
                    className="bg-primary flex-row items-center justify-center py-4 rounded-xl shadow-lg shadow-primary/40 active:scale-95 transition-transform"
                >
                    <Text className="text-white font-bold text-lg mr-2">Start Match</Text>
                    <MaterialIcons name="play-arrow" size={24} color="#fff" />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

function PlayerRow({ title }: { title: string }) {
    return (
        <View className="flex-row items-center justify-between bg-slate-100 dark:bg-primary/5 border border-slate-200 dark:border-primary/10 p-3 rounded-xl">
            <View className="flex-row items-center gap-4">
                <View className="h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                    <MaterialIcons name="person-add" size={20} color="#007AFF" />
                </View>
                <View>
                    <Text className="text-slate-900 dark:text-slate-100 text-base font-medium leading-none">{title}</Text>
                    <Text className="text-slate-500 dark:text-slate-400 text-xs mt-1">Select from contacts</Text>
                </View>
            </View>
            <TouchableOpacity className="h-9 w-9 items-center justify-center rounded-lg bg-primary active:scale-95 transition-transform">
                <MaterialIcons name="add" size={20} color="#fff" />
            </TouchableOpacity>
        </View>
    );
}
