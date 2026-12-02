
import { useState } from "react";
import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type Produto = {
  id: number;
  nome: string;
};

export default function ListaCompras() {
  const [listaNova, setListaNova] = useState<Produto[]>([]);
  const [nomeProduto, setNomeProduto] = useState("");

  function adicionarProduto() {
    if (nomeProduto.trim() === "") {
      return;
    }

    const produto: Produto = {
      id: Date.now(),
      nome: nomeProduto.trim(),
    };

    setListaNova((anterior) => [...anterior, produto]);

    // Limpar o campo depois de adicionar
    setNomeProduto("");
  }

  function removerProduto(prod: Produto) {
    const lista = listaNova.filter((item) => item.id !== prod.id);

    setListaNova(lista);
  }

  return (
    <FlatList
      style={styles.lista}
      data={listaNova}
      keyExtractor={(item) => item.id.toString()}
      renderItem={(item) => {
        return (
          <View style={styles.card}>
            <Text style={styles.texto}>
              {item.item.nome}
            </Text>

            <View style={{ justifyContent: "center" }}>
              <Button
                title="Remover"
                color="red"
                onPress={() => {
                  removerProduto(item.item);
                }}
              />
            </View>
          </View>
        );
      }}
      ListHeaderComponent={() => {
        return (
          <View>
            <Text style={styles.titulo}>
              Lista de Compras
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Digite um produto..."
              value={nomeProduto}
              onChangeText={setNomeProduto}
            />

            <Button
              title="Adicionar"
              onPress={adicionarProduto}
            />
          </View>
        );
      }}
      ListFooterComponent={() => {
        return (
          <Text style={styles.texto}>
            {listaNova.length} produto(s) na lista
          </Text>
        );
      }}
      ItemSeparatorComponent={() => {
        return <View style={styles.separador} />;
      }}
      ListEmptyComponent={() => {
        return (
          <Text style={styles.texto}>
            Lista está vazia!
          </Text>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  lista: {
    padding: 10,
  },
  card: {
    borderWidth: 2,
    borderRadius: 5,
    padding: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  texto: {
    fontSize: 20,
  },
  titulo: {
    fontSize: 30,
    color: "#130074",
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 5,
    padding: 10,
    fontSize: 18,
    marginBottom: 10,
  },
  separador: {
    borderWidth: 1,
    borderColor: "red",
    margin: 5,
  },
});
