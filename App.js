import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './screens/LoginScreen';
import CadastroUsuarioScreen from './screens/CadastroUsuarioScreen';
import ListaScreen from './screens/ListaScreen';
import CadastroContatoScreen from './screens/CadastroContatoScreen';
import EditarContatoScreen from './screens/EditarContatoScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">

        <Stack.Screen 
          name="Login" 
          component={LoginScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen 
          name="CadastroUsuario" 
          component={CadastroUsuarioScreen}
          options={{ title: "Cadastro" }}
        />

        <Stack.Screen 
          name="Lista" 
          component={ListaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen 
          name="CadastroContato" 
          component={CadastroContatoScreen}
          options={{ title: "Novo Contato" }}
        />

        <Stack.Screen 
          name="EditarContato" 
          component={EditarContatoScreen}
          options={{ title: "Editar Contato" }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}