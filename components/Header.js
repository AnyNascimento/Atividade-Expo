import React from 'react';
import { View, Image, StyleSheet } from 'react-native';

const Header = ({vestido}) => {
  // Componente funcional que recebe 'logo' como prop
  return (
    <View style={styles.header}>
      {/* Container do cabeçalho */}
      <Image 
        source={vestido} 
        style={styles.vestido} 
        resizeMode="contain"
        />
     {/* Imagem que mantém proporção dentro do espaço */}

    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    alignItems: 'left', // Centraliza horizontalmente
    padding: 0,         // Espaçamento interno
    backgroundColor: 'white', // Fundo branco
  },
  vestido: {
    width: 150,         // Largura fixa
    height: 50,         // Altura fixa
  },
});

export default Header;