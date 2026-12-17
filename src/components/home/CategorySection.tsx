import { View, Text, Pressable } from "react-native";
import { useState } from "react";

interface Categoria {
        id: number;
        nome: string;
        icone: string
    }

export default function CategorySection() {

    const [categoriaSelecionada, setCategoriaSelecionada] = useState<string | null>(null)

    const categorias: Categoria[] = [
        {id: 1, nome: "Pisos", icone: "Layers"},
        {id: 2, nome: "Porcelanatos", icone: "grid-3x3"},
        {id: 3, nome: "Revestimentos", icone: "grid-4x4"},
        {id: 4, nome: "Laminados", icone: "grid-5x5"}
    ]

    
    return (
        <View className="flex-col">
            <Text className="text-center font-bold text-2xl p-2">
                Explore por categoria
            </Text>
            <View className="flex-row flex-wrap gap-3"> {
                categorias.map((categoria) => (
                    <View key={categoria.id} className="w-[48%] rounded-xl border border-slate-200 bg-white p-4">
                        <Pressable onPress={() => setCategoriaSelecionada(categoria.nome)}>
                            <Text className="font-semibold text-[#1E293B]">
                                {categoria.nome}
                            </Text>
                        </Pressable>
                    </View>
                ))
            }
            </View>
        </View>
        
    )
}