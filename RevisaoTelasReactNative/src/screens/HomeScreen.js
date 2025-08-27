import React from 'react';
import { View, Text, Button, StyleSheet, Image, TouchableOpacity } from 'react-native';
import casual from "../../assets/casual_dog.png";
import google from "../../assets/Google.png";

const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Image
        source={{ casual }}
        style={styles.illustration}
      />
      <View style={styles.textContainer}>
        <Text style={styles.title}>Ótimo dia!</Text>
        <Text style={styles.subtitle}>Como deseja acessar?</Text>
      </View>
      <View style={styles.buttonGroup}>
        <TouchableOpacity style={styles.googleButton}>
          <Image source={{google}}/>
          <View style={styles.imgDog}>
            <Image source={{casual}}/>
          </View>
        <Button
          title="Como deseja acessar?"
          onPress={() => navigation.navigate('Login')
          }
        />
        </TouchableOpacity>
        <TouchableOpacity style={styles.optionsButton}>
          <Text style={styles.optionsButtonText}>Outras opções</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#14c871',
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: 20,
  },
  imgDog: {
    fontSize: 300,
    textAlign: 'center',
  },
  illustration: {
    width: '100%',
    height: 400,
    resizeMode: 'contain',
  },
  textContainer: {
    alignItems: 'center',
    marginTop: -20,
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 18,
    color: '#ffffffff',
    textAlign: 'center',
  },
  buttonGroup: {
    width: '100%',
    paddingHorizontal: 20,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffffff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  googleButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  optionsButton: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  optionsButtonText: {
    color: '#388E3C',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});


export default HomeScreen;