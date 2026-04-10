import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity, OnPress} from 'react-native';
import { Link } from 'expo-router';

// Componentes básicos do React Native:
// - View: container para outros componentes (como div no HTML)
// - Text: exibe textos
// - Image: exibe imagens
// - ScrollView: permite rolagem do conteúdo
// - StyleSheet: para estilização

import Header from '../components/Header';
import Compra from './Galeria'
// Importa nosso componente de cabeçalho personalizado



const Index = () => {
  // Componente da tela inicial
  return (
    <ScrollView style={styles.container} >
      {/* ScrollView permite rolar quando o conteúdo é maior que a tela */}
      <Header vestido={require('../assets/Logo_P.png')} />
      {/* Componente Header com a logo */}
      
      <Image 
        source={require('../assets/Banner1.png')} 
        style={styles.banner}
        resizeMode="cover"
        />
        {/* Imagem de banner com ajuste para cobrir o espaço */}
      
      
      <View style={styles.content}>
        {/* Container para o conteúdo textual */}
        <Text style={styles.title}>Encontre seu estilo</Text> 
      </View>      

    <View style={styles.imagens}>


<TouchableOpacity style={styles.junto}>

      <Image 
        source={require('../assets/produto5.jpg')} 
        style={styles.produto}
        resizeMode="contain"        
        />
      <Text style={styles.text}>Conjunto</Text>    
      
  </TouchableOpacity>



 <TouchableOpacity style={styles.junto}>
       <Image 
        source={require('../assets/produto2.jpg')} 
        style={styles.produto}
         resizeMode="contain"
        />
         <Text style={styles.text}>Shorts</Text>
 </TouchableOpacity>
 
 <TouchableOpacity style={styles.junto}> 
       <Image 
        source={require('../assets/produto3.jpg')} 
        style={styles.produto}
        resizeMode="contain"
        />
        <Text style={styles.text}>Moletom</Text>
 </TouchableOpacity>

 <TouchableOpacity style={styles.junto}> 
       <Image 
        source={require('../assets/produto1.jpg')} 
        style={styles.produto}
         resizeMode="contain"
        />
        <Text style={styles.text}>Vestido</Text>
 </TouchableOpacity>
    </View>
    </ScrollView>
  );
};

const images = [
  require('../assets/Logo_P.png'),
  require('../assets/produto1.jpg'),
  require('../assets/Banner1.png'),
  require('../assets/Logo_P.png'),
  // Adicione mais imagens conforme necessário
];


const styles = StyleSheet.create({
  // Objeto de estilos (similar ao CSS)
  container: {
    flex: 1,            // Ocupa todo o espaço disponível
    backgroundColor: 'white', // Fundo branco
  },
  banner: {
    width: '100%',      // Largura total
    height: 200,        // Altura fixa
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#a68fb8',
    textAlign: 'center',
  },
  text:{
    color:'black',
    justifyContent: 'center',
    },
  imagens: {
   flexDirection: 'row',
    flexWrap: 'wrap',
  },
  produto: {
    width: '100%',      // Largura total
    height: 100, 
  },
  junto: {
    width: '50%',       
    alignItems: 'center',
    marginBottom: 20,
    border: 1,
    borderColor: 'black',
  }
  // ... outros estilos
});

export default Index; 