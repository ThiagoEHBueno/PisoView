import { View, Text, Pressable } from "react-native";

export default function HeroSelection(){
    return (
        <View className="mt-8 gap-4">
            <Text className="text-3x1 font-bold text-[#1E2938]">
                Seu ambiente, do seu jeito.
            </Text>

            <Text className="text-base leading-6 text-slate-500">
                Visualize pisos e revestimentos no seu próprio espaço antes de escolher.
            </Text>

            <Pressable className="rounded-xl bg-[#16A085] p-4">
                <Text className="text-center font-bold text-white">
                    Explorar revestimentos
                </Text>
            </Pressable>
        </View>
    )
}
