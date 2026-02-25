import React from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function LoginScreen({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text>Login</Text>

      <TextInput
        placeholder="login"
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <TextInput
        placeholder="senha"
        secureTextEntry
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Button
        title="Entrar"
        onPress={() => navigation.navigate('Lista')}
      />

      <Button
        title="Cadastre-se"
        onPress={() => navigation.navigate('CadastroUsuario')}
      />
    </View>
  );
}