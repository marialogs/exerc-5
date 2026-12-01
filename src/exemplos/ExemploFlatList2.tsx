import { FlatList, StyleSheet, Text, View } from "react-native";

    type Produto = {
        nome: string,
        preco: number
    }

export default function ExemploFlatList2(){
  
  const listaProdutos: Produto[] = [
    { nome: 'Água Cristal', preco: 3.50 },
    { nome: 'Coca-Cola 2L', preco: 14.99 },
    { nome: 'Batata Chips 140g', preco: 7.90 },
    { nome: 'Bloco', preco: 150 },
    { nome: 'Suco 150g', preco: 100 },
    { nome: 'Whey', preco: 400 }
  ];
  
    return(
        <FlatList
            style={styles.lista}
            data={listaProdutos}
            renderItem={(item)=>{
                return (
                    <View style={styles.card}>
                        <Text style={styles.texto}>Nome: {item.item.nome}</Text>
                        <Text style={styles.texto}>Preço: {item.item.preco.toFixed(2)}</Text>
                    </View>
                )
            }}
            ListHeaderComponent={()=>{
                return
            }}

           
            ListFooterComponent={()=>{
                return( 
                   <Text>{listaProdutos.length} Produto(s) </Text>
                )
            }} 
                ItemSeparatorComponent={()=>{
                    return (
                        <View style={styles.separador}></View>
                    )
                }}
            />
    )
}

const styles = StyleSheet.create({
    lista: {
        height: 100
    },
    card: {
        borderWidth: 2,
        borderRadius: 5,
        padding: 5
    },
    texto: {
        fontSize: 20
    },
    titulo: {
        fontSize: 30,
        color: '#130074'
    },
    separador: {
        borderWidth: 2,
        borderColor: 'red',
        margin: 5
    }
})