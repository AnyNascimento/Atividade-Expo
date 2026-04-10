import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import Index from '../telas/Index';
import Galeria from '../telas/Galeria';
import Produtos from '../telas/Produtos';
import Sobre from '../telas/Sobre';
import Contato from '../telas/Contato';

const Tab = createBottomTabNavigator();

const AppNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Index') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Sobre') {
            iconName = focused ? 'information-circle' : 'information-circle-outline';
          } else if (route.name === 'Produtos') {
            iconName = focused ? 'bag' : 'bag-outline';
          } else if (route.name === 'Galeria') {
            iconName = focused ? 'images' : 'images-outline';
         } else if (route.name === 'Contato') {
           iconName = focused ? 'mail' : 'mail-outline';
          }
          
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#6200ee',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
      })}
    >
      <Tab.Screen name="Index" component={Index} />
       <Tab.Screen name="Produtos" component={Produtos} />
       <Tab.Screen name="Galeria" component={Galeria} />
       <Tab.Screen name="Sobre" component={Sobre} />    
      <Tab.Screen name="Contato" component={Contato} />
     
    </Tab.Navigator>
  );
};

export default AppNavigator;