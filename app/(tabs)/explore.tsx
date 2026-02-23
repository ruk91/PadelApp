import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function ExploreScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="flex-row items-center justify-between px-4 py-4 border-b border-primary/10">
        <Text className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Matches
        </Text>
      </View>

      <ScrollView className="flex-1 px-4 py-4" contentContainerStyle={{ paddingBottom: 100 }}>

        {/* Placeholder for matches similar to Dashboard */}
        <View className="space-y-3 gap-3">
          {/* Match 1 */}
          <TouchableOpacity
            onPress={() => router.push('/summary')}
            className="bg-slate-100 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-200 dark:border-slate-800/60"
          >
            <View className="flex-row justify-between items-center mb-3">
              <Text className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Yesterday • 18:30</Text>
              <View className="px-2 py-0.5 rounded-full bg-primary/20">
                <Text className="text-primary text-[10px] font-black uppercase">Win</Text>
              </View>
            </View>
            <View className="flex-row items-center justify-between">
              <Text className="font-bold text-sm text-right flex-1 text-slate-900 dark:text-slate-100" numberOfLines={1}>Alex / You</Text>
              <View className="px-4">
                <View className="bg-primary px-2 py-1.5 rounded-lg shadow-sm">
                  <Text className="text-white font-black text-xs leading-none">6 - 4</Text>
                </View>
              </View>
              <Text className="font-bold text-sm text-left flex-1 text-slate-500 dark:text-slate-400" numberOfLines={1}>Marc / Dani</Text>
            </View>
          </TouchableOpacity>

          {/* Match 2 */}
          <TouchableOpacity
            onPress={() => router.push('/summary')}
            className="bg-slate-100 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-200 dark:border-slate-800/60"
          >
            <View className="flex-row justify-between items-center mb-3">
              <Text className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">24 Oct • 09:15</Text>
              <View className="px-2 py-0.5 rounded-full bg-slate-500/10">
                <Text className="text-slate-500 text-[10px] font-bold uppercase">Loss</Text>
              </View>
            </View>
            <View className="flex-row items-center justify-between">
              <Text className="font-bold text-sm text-right flex-1 text-slate-500 dark:text-slate-400" numberOfLines={1}>Lucas / You</Text>
              <View className="px-4">
                <View className="bg-slate-700 px-2 py-1.5 rounded-lg">
                  <Text className="text-white font-black text-xs leading-none">3 - 6</Text>
                </View>
              </View>
              <Text className="font-bold text-sm text-left flex-1 text-slate-900 dark:text-slate-100" numberOfLines={1}>Sofi / Leo</Text>
            </View>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
