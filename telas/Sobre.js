import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import Header from '../components/Header';

const AboutScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <Header logo={require('../assets/Logo_P.png')} />
      
      <View style={styles.content}>
        <Text style={styles.title}>Sobre Nossa Marca</Text>
        
        <Image 
          source={require('../assets/Logo_P.png')} 
          style={styles.image}
          resizeMode="cover"
        />
        
        <Text style={styles.text}>
          Fundada em 2010, nossa marca tem como missão oferecer produtos de alta qualidade com 
          comprometimento ambiental e social. Acreditamos que é possível unir excelência em 
          produtos com responsabilidade socioambiental.
        </Text>
        
        <Text style={styles.subtitle}>Nossos Valores</Text>
        <Text style={styles.text}>
          • Qualidade acima de tudo{"\n"}
          • Sustentabilidade{"\n"}
          • Inovação constante{"\n"}
          • Satisfação do cliente
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    color: 'purple',
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: 'black',
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: 'black',
    marginBottom: 15,
  },
  image: {
    width: '100%',
    height: 350,
    borderRadius: 8,
    marginBottom: 20,
  },
});

export default AboutScreen;