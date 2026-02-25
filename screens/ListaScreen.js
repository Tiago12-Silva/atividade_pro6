import React from 'react';
import { View, Text, Button, FlatList, TouchableOpacity } from 'react-native';

const contatos = [
  { id: '1', nome: 'Marcos Andrade', telefone: '81 988553424', email: 'mand@gmail.com' },
  { id: '2', nome: 'Patrícia Tavares', telefone: '81 998765332', email: 'pat@gmail.com' },
  { id: '3', nome: 'Rodrigo Antunes', telefone: '81 987765525', email: 'rod@gmail.com' },
];

export default function ListaScreen({ navigation }) {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Lista de Contatos</Text>

      <Button
        title="+"
        onPress={() => navigation.navigate('CadastroContato')}
      />

      <FlatList
        data={contatos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate('EditarContato', { contato: item })}
          >
            <Text>{item.nome}</Text>
            <Text>{item.telefone}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}