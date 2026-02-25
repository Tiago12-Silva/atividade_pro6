import React from 'react';
import { View, Text, Button } from 'react-native';

export default function EditarContatoScreen({ route, navigation }) {
  const { contato } = route.params;

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Alteração / Exclusão de Contatos</Text>

      <Text>{contato.telefone}</Text>
      <Text>{contato.nome}</Text>
      <Text>{contato.email}</Text>

      <Button title="Alterar" onPress={() => navigation.goBack()} />
      <Button title="Excluir" onPress={() => navigation.goBack()} />
    </View>
  );
}