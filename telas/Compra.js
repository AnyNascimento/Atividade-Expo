import React from 'react';
import { View, Text, Image, FlatList, StyleSheet } from 'react-native';
import Header from '../components/Header';

const Compra = ({route}) => {
  const navigation = useNavigation();
     const { nameprod, name, value } = route.params;
     
    return ( 
      <>
      <View style={styles.header}>
       <TouchableOpacity onPress={() => navigation.goBack()}>
      <Feather name="arrow-left" size={24} style={styles.icon} />
      </TouchableOpacity>     
      </View>

    <View style={styles.box}>
      <Text style={styles.textonome}>{name}</Text>
      <Text style={styles.textovalor}>{value}</Text>
    </View>

      <View style={styles.boxcarrinho}>
        <View style={styles.carrinho}>
        <TouchableOpacity style={styles.btn}>
         <Text style={styles.textocar}>Comprar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btn}>
        <Text style={styles.textocar}>Adicionar ao carrinho</Text>
      </TouchableOpacity>   
      </View>
    </View>
    </>
    );
};

export default Compra;