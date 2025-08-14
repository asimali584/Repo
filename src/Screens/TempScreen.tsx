import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TempScreen = () => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        },
      ]}
    >
      <ScrollView contentContainerStyle={[ 
        { paddingBottom: insets.bottom, paddingTop: insets.top }
        ]}>
        <Text>Hello</Text>
        <Text>Top inset: {insets.top}</Text>
        <Text>Bottom inset: {insets.bottom}</Text>
        <Text>Left inset: {insets.left}</Text>
        <Text>Right inset: {insets.right}</Text>

        {/* Example long content */}
        {Array.from({ length: 100 }, (_, i) => (
          <Text key={i} style={styles.item}>
            Item {i + 1}
          </Text>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'red',
  },
  item: {
    fontSize: 16,
    color: 'white',
  },
});

export default TempScreen;
