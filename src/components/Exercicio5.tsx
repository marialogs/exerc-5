import { FlatList, StyleSheet, Text, View } from "react-native";

type Aluno = {
    id: string;
    nome: string;
    idade: number;
};

export default function ListaAlunos() {

    const listaAlunos: Aluno[] = [
        {id:'1', nome: 'Ana Souza', idade: 40},
        {id:'2', nome: 'Lucius', idade: 18},
        {id:'3', nome: 'Carlos Eduardo', idade: 20},
        {id:'4', nome: 'Gabriel Lima', idade: 25},
        {id:'5', nome: 'Amando lindo', idade: 100},
        {id:'6', nome: 'Carlão Amaral', idade: 50},
    ]

    return (
        <FlatList
            style={styles.lista}
            data={listaAlunos}
            keyExtractor={(item) => item.id}
            renderItem={(item) => {
                return (
                    <View style={styles.card}>
                        <Text style={styles.texto}>ID: {item.item.id}</Text>
                        <Text style={styles.texto}>Nome: {item.item.nome}</Text>
                        <Text style={styles.texto}>Idade: {item.item.idade} anos</Text>
                    </View>
                )
            }}
            ListHeaderComponent={() => {
                return (
                    <View>
                        <Text style={styles.titulo}>Lista de Alunos</Text>
                    </View>
                )
            }}
            ListFooterComponent={() => {
                return (
                    <Text style={styles.rodape}>{listaAlunos.length} Aluno(s)</Text>
                )
            }}
            ItemSeparatorComponent={() => {
                return (
                    <View style={styles.separador}></View>
                )
            }}
        />
    )
}

const styles = StyleSheet.create({
    lista: {
        marginTop: 40,
        paddingHorizontal: 10
    },
    card: {
        borderWidth: 2,
        borderRadius: 5,
        padding: 10
    },
    texto: {
        fontSize: 20
    },
    titulo: {
        fontSize: 30,
        color: '#130074',
        marginBottom: 10
    },
    rodape: {
        fontSize: 18,
        marginTop: 10,
        fontWeight: 'bold'
    },
    separador: {
        borderWidth: 2,
        borderColor: 'red',
        margin: 5
    }
}) 