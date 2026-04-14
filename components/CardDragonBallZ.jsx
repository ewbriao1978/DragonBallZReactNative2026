import React from 'react';
import { View, Text, Image, FlatList } from 'react-native';

const CardDragonBallZ = ({ characters }) => {
  return (
    <View>
    
        <FlatList
          data={characters}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View>
              <Image source={{ uri: item.image }} style={{ width: 100, height: 100 }} />
              <Text>{item.name}</Text>
              <Text>{item.gender}</Text>
            </View>
          )}

        />
    </View>
  );
};

export default CardDragonBallZ;
