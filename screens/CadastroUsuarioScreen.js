import React from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function CadastroUsuarioScreen({ navigation }) {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Cadastro de Usuários</Text>

      <TextInput placeholder="nome" style={{ borderWidth: 1, marginBottom: 10 }} />
      <TextInput placeholder="cpf" style={{ borderWidth: 1, marginBottom: 10 }} />
      <TextInput placeholder="email" style={{ borderWidth: 1, marginBottom: 10 }} />
      <TextInput
        placeholder="senha"
        secureTextEntry
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Button title="Salvar" onPress={() => navigation.goBack()} />
    </View>
  );
}