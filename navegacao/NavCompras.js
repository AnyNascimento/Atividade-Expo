import React from 'react';
import Compra from '../telas/Compra';
import { createStackNavigator } from '@react-navigation/stack';
import AppNavigator  from './Navegacao';

const Stack = createStackNavigator();

const NavCompra = () => {
  return (
    <Stack.Navigator>
    <Stack.Screen name="Tab" component={AppNavigator} />
    <Stack.Screen
        name="Compra"
        component={Compra}
        options={{ headerShown: false,  }}
      />
     </Stack.Navigator> 
  )
}

export default NavCompra