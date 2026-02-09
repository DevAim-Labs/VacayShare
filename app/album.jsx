import { StyleSheet, Text, View } from 'react-native'
import { Link } from 'expo-router'
import ThemedView from '../components/ThemedView'
import ThemedLogo from '../components/ThemedLogo'
import EF from '../assets/images/EF.png'



const album = () => {
  return (
    <ThemedView style={styles.container}>

      <View style={styles.header}>
        <ThemedLogo style={styles.img}/>
        <Link href="/" style={{color: 'black'}}>Home</Link>
      </View>

    </ThemedView>
    
  )
}

export default album

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 5,
    paddingTop: 16,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0, 0, 0, 0.06)",
  },
  header_text: {
      flex: 1,
  },
  img: {
    marginVertical: 20,
    width: '100%',
    height: 200
  }

})