import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function DashboardScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>

        {/* Header */}
        <View className="flex-row items-center justify-between px-4 py-2 border-b border-slate-200/50 dark:border-slate-800/50">
          <View className="h-10 w-10 overflow-hidden rounded-full border-2 border-primary">
            <Image
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3g4Ar5ie6zcIiYduBMt5fAgK31mUEapXvhMt8g1J4UguvwXoRdNZSPEVVCDSLiEbimUucrGq0HiFcGgPjhG7MEA3asqejr6nM2jvA2i9JQKjqjtrg8jdwsAnsNZ_FfQOgNl-g8chOhAH0gn6_nm8gacikochgrjeAzQV9CZsMt0BwSAhZ_0LQcAbYc4Wr1o5L9EYbnvfGiGcOEtlR1ldhtKQgEDNo6fNLk062KD0_XcHQFc73qhlSUvHGIr184TrimIR46lFHPfoK' }}
              className="w-full h-full"
            />
          </View>
          <Text className="flex-1 px-4 text-lg font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            Padel Dashboard
          </Text>
          <TouchableOpacity className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200/50 dark:bg-slate-800/50">
            <MaterialIcons name="notifications-none" size={24} color="#64748b" className="dark:text-slate-300" />
          </TouchableOpacity>
        </View>

        {/* Stats Section */}
        <View className="p-4 grid grid-cols-2 flex-row gap-3">
          <View className="flex-1 bg-primary/10 dark:bg-primary/20 border border-primary/30 p-4 rounded-2xl">
            <Text className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-wider">Win Rate</Text>
            <View className="flex-row items-end gap-1 mt-1">
              <Text className="text-2xl font-bold text-primary">68%</Text>
              <Text className="text-xs text-primary font-bold mb-1">↑ 4%</Text>
            </View>
          </View>
          <View className="flex-1 bg-slate-200/50 dark:bg-slate-800/50 border border-slate-300/30 dark:border-slate-700/30 p-4 rounded-2xl">
            <Text className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-wider">Total Games</Text>
            <View className="flex-row items-end gap-1 mt-1">
              <Text className="text-2xl font-bold text-slate-900 dark:text-slate-100">142</Text>
              <Text className="text-xs text-slate-500 mb-1">played</Text>
            </View>
          </View>
        </View>

        {/* Start New Match Section */}
        <View className="px-4 py-2">
          <Text className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-4 tracking-tight">Start New Match</Text>
          <View className="space-y-4 gap-4">

            {/* Regular Match Card */}
            <View className="relative overflow-hidden flex-col rounded-2xl bg-slate-900 border border-slate-800">
              <Image
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADQSyeTZBj6xJqw26i1R-F30I7htPAodtBe-VLUNZtK01Thr8gTqjOb0UxgODTr1ADaSx6REVtVDzT1aFlI7-pDwA1kLNt61DVdKJ2ABZ795HlJ2k9aNV9FJKuZrsCrX6BuUM4Nov_8sFoN9CuuV4aHWCv8g8SdieaaElnM8D-ltHwUbSgwqMKVTmOWjV90IUPugLm2VUkoCpWeAYFnI9z33602G6Gn7sSq9TdPvYdLrvgIlziMWCbOrNZ_UgUpEaHM8w913TETIK4' }}
                className="w-full aspect-[21/9]"
              />
              <View className="absolute inset-0 bg-slate-900/40" />
              <View className="absolute bottom-0 w-full p-4">
                <Text className="text-white text-lg font-bold">Regular Match</Text>
                <View className="flex-row items-center justify-between mt-1">
                  <Text className="text-slate-300 text-sm">Quick 2vs2 or 1vs1 match</Text>
                  <TouchableOpacity
                    onPress={() => router.push('/setup')}
                    className="flex h-10 min-w-[100px] items-center justify-center rounded-xl bg-primary px-4 shadow-lg shadow-primary/30"
                  >
                    <Text className="text-white text-sm font-bold">Play Now</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Americano Tournament Card */}
            <View className="relative overflow-hidden flex-col rounded-2xl bg-slate-900 border border-slate-800 mt-4">
              <Image
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-Gwd96Each1cRxeeT4SFFNyeKXo5TyU2Vxlx5yNGQsp1zqYv8QGvmM4pzU8b-DdE7a0CZzVptVrOZvr-RXbmhzZqk2acP1nzzjqiTMnvwdIfDsq9E_GUlKyMpPwzdfAqCiN7ODDG3o5ZEiXNezsDqIzixm1QVLPh-oCn2vLClFABxHYAQIdGWZc-ab6xe6IBddqQAV0OhFP9wwfjYiP1ku5DmxUZlG8kpqrfgfA27Phh5Fs0GYc2X4U7n97f9Sun0NpF7R31WRtnQ' }}
                className="w-full aspect-[21/9]"
              />
              <View className="absolute inset-0 bg-slate-900/40" />
              <View className="absolute bottom-0 w-full p-4">
                <Text className="text-white text-lg font-bold">Americano Tournament</Text>
                <View className="flex-row items-center justify-between mt-1">
                  <Text className="text-slate-300 text-sm">Round robin format</Text>
                  <TouchableOpacity
                    onPress={() => router.push('/americano-setup')}
                    className="flex h-10 min-w-[100px] items-center justify-center rounded-xl bg-slate-100 px-4"
                  >
                    <Text className="text-slate-900 text-sm font-bold">Setup</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Recent Matches */}
        <View className="p-4 mt-2">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">Recent Matches</Text>
            <TouchableOpacity>
              <Text className="text-primary text-sm font-semibold">View All</Text>
            </TouchableOpacity>
          </View>

          <View className="space-y-3 gap-3">
            {/* Match 1 */}
            <View className="bg-slate-100 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-200 dark:border-slate-800/60">
              <View className="flex-row justify-between items-center mb-3">
                <Text className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Yesterday • 18:30</Text>
                <View className="px-2 py-0.5 rounded-full bg-primary/20">
                  <Text className="text-primary text-[10px] font-black uppercase">Win</Text>
                </View>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="font-bold text-sm text-right flex-1 text-slate-900 dark:text-slate-100 truncate" numberOfLines={1}>Alex / You</Text>
                <View className="px-4">
                  <View className="bg-primary px-2 py-1.5 rounded-lg shadow-sm">
                    <Text className="text-white font-black text-xs leading-none">6 - 4</Text>
                  </View>
                </View>
                <Text className="font-bold text-sm text-left flex-1 text-slate-500 dark:text-slate-400 truncate" numberOfLines={1}>Marc / Dani</Text>
              </View>
            </View>

            {/* Match 2 */}
            <View className="bg-slate-100 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-200 dark:border-slate-800/60 mt-3">
              <View className="flex-row justify-between items-center mb-3">
                <Text className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">24 Oct • 09:15</Text>
                <View className="px-2 py-0.5 rounded-full bg-slate-500/10">
                  <Text className="text-slate-500 text-[10px] font-bold uppercase">Loss</Text>
                </View>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="font-bold text-sm text-right flex-1 text-slate-500 dark:text-slate-400 truncate" numberOfLines={1}>Lucas / You</Text>
                <View className="px-4">
                  <View className="bg-slate-700 px-2 py-1.5 rounded-lg">
                    <Text className="text-white font-black text-xs leading-none">3 - 6</Text>
                  </View>
                </View>
                <Text className="font-bold text-sm text-left flex-1 text-slate-900 dark:text-slate-100 truncate" numberOfLines={1}>Sofi / Leo</Text>
              </View>
            </View>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
