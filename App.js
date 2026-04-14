import React, {useEffect, useState}  from 'react';
import CardDragonBallZ from './components/CardDragonBallZ';
import api from './services/api';


import { StyleSheet, Text, View, FlatList, Image, TouchableOpacity, } from 'react-native';

export default function App() {

  const [characters, setCharacters] = useState([]);
  useEffect(() => {
    loadCharacters();
  }, []);


  const loadCharacters = async () => {
    try {
      const response = await api.get('characters');
      setCharacters(response.data.items);
      console.log(response.data.items);
    } catch (error) {
      console.error('Error fetching characters:', error);
    }
  }

  return (
    <View style={styles.container}>
      <Text>DRAGON BALL Z</Text>

      {characters.length > 0 ? (
        <CardDragonBallZ characters={characters} />
      ) : (
        <Text>No characters found.</Text>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
