import {
  View,
  Text,
  Dimensions,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import React, { useState } from 'react';
import Video from 'react-native-video';

const screenWidth = Dimensions.get('screen').width;
const videoWidth = screenWidth * 0.6;
const videoHeight = (videoWidth * 9) / 16;

const generateTilesForColumn = (count, width, height) => {
  // Create vertically stacked tiles evenly spaced in the column height
  const tiles = [];
  const tileHeight = 80;
  const gap = (height - count * tileHeight) / (count + 1);
  for (let i = 0; i < count; i++) {
    const top = gap + i * (tileHeight + gap);
    tiles.push({
      id: `${width}-${i}`,
      left: 0,
      top,
      width,
      height: tileHeight,
      label: `Tile ${i + 1}`,
    });
  }
  return tiles;
};

export default function HomeScreen() {
  const [url, setUrl] = useState(
    'https://www.youtube.com/watch?v=w_RPi9BCmRc'
  );
  const [inputText, setInputText] = useState('');

  const leftColumnWidth = videoWidth * 0.3;
  const rightColumnWidth = videoWidth * 0.7;

  const rightTiles = generateTilesForColumn(5, rightColumnWidth, videoHeight);

  const allTiles = [...rightTiles];

  const [focusedTile, setFocusedTile] = useState(null);

  const updateUrl = () => {
    if (inputText) {
      setUrl(inputText);
    }
  };

  return (
    <View
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        gap: 16,
      }}
    >
      <Text style={{ fontSize: 20 }}>Video Player</Text>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <TextInput
          placeholderTextColor="#cacaca"
          placeholder="Enter URL"
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          focusable
        />

        <TouchableOpacity onPress={updateUrl} style={styles.button} focusable hasTVPreferredFocus>
          <Text style={{ color: '#fff', fontSize: 16 }}>Submit</Text>
        </TouchableOpacity>
      </View>

      <View
        style={{
          width: videoWidth,
          height: videoHeight,
        }}
      >
        <Video source={{ uri: url }} style={{ width: '100%', height: '100%' }} controls />

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    width: 500,
    borderWidth: 1,
    borderColor: '#eaeaea',
    borderRadius: 8,
    paddingHorizontal: 16,
    color: '#000',
  },
  button: {
    backgroundColor: '#007aff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: videoWidth,
    height: videoHeight,
    flexDirection: 'row',
  },
  tile: {
    position: 'absolute', // Use absolute for precise positioning within overlay
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tileFocused: {
    borderWidth: 3,
    borderColor: '#00ffff',
    backgroundColor: 'rgba(0,0,0,0.8)',
  },
});
