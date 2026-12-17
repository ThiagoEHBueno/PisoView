import { View, Text, Pressable} from 'react-native'

export default function HomeHeader() {
    return (
    <View className='flex-row justify-between items-center'>
        <Text className='text-lg font-bold text-[#1E293B]'>
            PisoView
        </Text>

        <Pressable>
            <Text className="text-sm font-semi-bold text-[#16A085]">
                MENU
            </Text>
        </Pressable>
    </View>
    )
}