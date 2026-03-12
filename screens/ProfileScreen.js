import { useContext } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function ProfileScreen() {

  const { signOut } = useContext(AuthContext);

  return (
    <View style={styles.container}>

      <View style={styles.header}></View>

      <Text style={styles.name}>Hung Nguyen</Text>

      <Text style={styles.job}>Mobile developer</Text>

      <Text style={styles.desc}>
        I have above 5 years of experience in native mobile apps development,
        now I am learning React Native
      </Text>

      <Button title="Sign Out" onPress={signOut} />

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    alignItems:"center"
  },

  header:{
    width:"100%",
    height:150,
    backgroundColor:"#1fa4d8",
    marginBottom:20
  },

  name:{
    fontSize:22,
    fontWeight:"bold"
  },

  job:{
    color:"#1fa4d8",
    marginBottom:10
  },

  desc:{
    textAlign:"center",
    paddingHorizontal:40,
    marginBottom:20
  }

});