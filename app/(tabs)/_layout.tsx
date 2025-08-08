import { Ionicons } from '@expo/vector-icons';
import { Tabs } from "expo-router";

export default function TabLayout(){
    return(
        <Tabs>
            <Tabs.Screen name="index" options={{title: "Lista de espera", tabBarIcon: () => <Ionicons name="car" size={24}/>}}/>
            <Tabs.Screen name="drivers" options={{title: "Choferes", tabBarIcon: () => <Ionicons name="person" size={24}/>}} />
            <Tabs.Screen name="trips" options={{title: "Viajes", tabBarIcon: () => <Ionicons name="airplane" size={24}/>}} />
        </Tabs>
    );
}