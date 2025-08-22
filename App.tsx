import { 
  StyleSheet, 
  Text, 
  View,
  Image,
  ImageBackground,
  TextInput,
  Switch,
  Button
} from 'react-native';

import React, { useState } from 'react';

// Importando o Picker do React Native Picker
import {Picker} from '@react-native-picker/picker';

// Importando o Slider do React Native Community
import Slider from '@react-native-community/slider';
import { StatusBar } from 'expo-status-bar';


export default function App() {

  type Sexo = 'masculino' | 'feminino';
  
  const [sexo, setSexo] = useState<Sexo | undefined>(undefined);

  const [valor, setValor] = useState(250);

  const [texto, setTexto] = useState('');

  const [nu, setNu] = useState('');

  const [isEstudante, setIsEstudante] = useState(false); // estado inicial: não estudante

    const apenasLetras = (input: string) => {
    // Remove tudo que não for letra (a-z ou A-Z)
  const filtrado = input.replace(/[^a-zA-Z ]/g, ''); // ← note o espaço entre A-Z e ]
  setTexto(filtrado);
};


  const apenasNumeros = (input: string) => {
    // Remove tudo que não for número (0-9)
    const filtrado = input.replace(/[^0-9]/g, '');
    setNu(filtrado);
  };

  return (
    <>
    <StatusBar 
    style="light" 
    backgroundColor="transparent"
    />


    <ImageBackground 
      source={{ uri: 'https://img.freepik.com/vetores-gratis/background-banner-gradiente-colorido_677411-3674.jpghttps://img.freepik.com/vetores-gratis/fundo-abstrato-gradiente-desenho-colorido_677411-3431.jpg?semt=ais_hybrid&w=740&q=80' }}
      style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        
    <View style={styles.container}>
      <Text style={styles.TextTitle}>Banco React</Text>

      <Image
        source={{ uri: 'https://images.vexels.com/media/users/3/129288/isolated/preview/52e06e07244a3590366669665ea540e3-icone-do-circulo-do-banco-3.png' }}
        style={{ width: 70, height: 80, marginTop: 5}}
        resizeMode="contain"    
      />

      <TextInput
        style={styles.TextNome}
        placeholder="Digite seu nome"
        keyboardType="default"
        onChangeText={apenasLetras}
        value={texto}
        />

        
      <TextInput
        style={styles.TextIdade}
        placeholder="Digite seu idade"
        keyboardType="numeric"
        value={nu}
        maxLength={22}
        onChangeText={(input) => {
        const filtrado = input.replace(/[^0-9]/g, ''); // apenas números
        setNu(filtrado.slice(0, 2)); // limita para 2 dígitos
        }}
        />

      <Picker
      style={styles.TextSexo}
      selectedValue={sexo}
      onValueChange={(itemValue: Sexo, itemIndex: number) => {console.log(itemValue, itemIndex);
      setSexo(itemValue);
      }}
      >
        <Picker.Item label="Selecione uma opção" value={undefined} />
        <Picker.Item label="Masculino" value="masculino" />
        <Picker.Item label="Feminino" value="feminino" />
      </Picker>
        
      <Text style={styles.TextLimite}>Limite cartão</Text>

      <Slider
        style={{width: 200, height: 10, marginTop: 10}}
        minimumValue={250}
        maximumValue={4000}
        step={1}
        value={valor}
        onValueChange={(novoValor) => setValor(novoValor)}
        minimumTrackTintColor="#00ff0dff"
        maximumTrackTintColor="#000000"
      />

      <Text style={styles.TextValor}>{` R$ ${valor}`}</Text>
      
    <View style={styles.container2}>
      <View style={styles.linha}>
        <Text style={styles.texto}>Estudante</Text>
        <Switch
          value={isEstudante}
          onValueChange={setIsEstudante}
          trackColor={{ false: '#767577', true: '#81b0ff' }}
          thumbColor={isEstudante ? '#f5dd4b' : '#f4f3f4'}
          ios_backgroundColor="#3e3e3e"
        />
      </View>
      
       <Button
        color="#52A89D"
        title="Criar Conta"
        onPress={() => {
          alert(`Nome: ${texto}, Idade: ${nu}, Sexo: ${sexo}, Limite: ${valor}, Estudante: ${isEstudante}`);
        }}
        
        

      />
    </View>


    </View>
    </ImageBackground>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: 50,
  },
  TextTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#52A89D',
    
  },
  TextNome: {
    height: 40, 
    width: 200, 
    borderColor: 'gray', 
    borderWidth: 1, 
    marginTop: 20, 
    paddingLeft: 10,
    backgroundColor: '#ffffffff',
    borderRadius: 20,
  },
    TextIdade: {
    height: 40, 
    width: 200, 
    borderColor: 'gray', 
    borderWidth: 1, 
    marginTop: 20, 
    paddingLeft: 10,
    backgroundColor: '#ffffffff',
    borderRadius: 20,
  },
  TextSexo: {
    height: 50, 
    width: 200, 
    marginTop: 20, 
    backgroundColor: '#ffffffff', 
    borderRadius: 20
  },
  TextLimite: {
    marginTop: 20,
    fontSize: 15,
    fontWeight: 'bold',
    fontStyle: 'italic',
    color: '#52A89D',
  },
  TextValor: {
    fontSize: 15,
    color: '#fff',
    marginTop: 5,
  },
  container2: {
    flex: 1,
    alignItems: 'center',
  },
  linha: {
    flexDirection: 'row', 
    alignItems: 'center', 
  },
  texto: {
    fontSize: 18,
    marginRight: 10,
    color: '#fff',
  },
});
