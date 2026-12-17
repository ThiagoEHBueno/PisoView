import { View, Text } from "react-native";
import HomeHeader from "@/components/home/HomeHeader"
import HeroSelection from "@/components/home/HeroSelection";
import CategorySection from "@/components/home/CategorySection";
// import App from '@/components/imagem-centro'


export default function HomeScreen() {
  return (
    <View className="flex-1 bg-slate-50 p-5">
      <HomeHeader />

      <Text className="text-3-1 font-bold text-slate-800">
        PisoView
      </Text>
      <Text className="text-base text-slate-600">
        Transforme seus ambientes.
      </Text>
      {/* <App></App> */}
      <HeroSelection />
      <CategorySection/>
    </View>
  )
}