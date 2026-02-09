import { StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native'
import EF from '../assets/images/EF.png'
import { Ionicons } from '@expo/vector-icons'
import { Link, router} from 'expo-router'
import Spacer from '../components/Spacer'

// Themed components
import ThemedView from '../components/ThemedView'


const Home = () => {
  return (
    <ThemedView style={{flex: 1, backgroundColor: '#eee'}}>
        <View style={{ paddingTop: 20, paddingHorizontal: 20, backgroundColor: '#eee', marginBottom: 20}}>
            <View style={styles.header}>
                <View style={styles.header_text}>
                    <Text style={styles.title}>Your Albums</Text>
                    <Text style={styles.subtitle}>Capture your memories</Text>
                </View>
                <TouchableOpacity style={styles.add_album_button} activeOpacity={0.8}>
                    <Ionicons name="add" size={26} color="#FFFFFF" />
                </TouchableOpacity>
            </View>
        </View>




        <TouchableOpacity onPress={() => router.push('/album')}>
            <View style={{ paddingHorizontal: 20, marginBottom: 20}}>
                <View style={styles.album_card}>
                    <Image source={EF} resizeMode="cover" style={styles.album_card_image} />
                    <View style={styles.album_card_content}>
                        <Text style={styles.album_card_title}>Summer in Bali</Text>
                        <Text style={styles.album_card_date}>15 Jun - 25 Jun 2025</Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    </ThemedView>
  )
}

export default Home

const styles = StyleSheet.create({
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
    title: {
        fontSize: 24,
        fontWeight: '800',
        fontFamily: 'Montserrat',
        letterSpacing: -0.5
    },
    subtitle: {
        fontSize: 15,
        fontWeight: '500',
        fontFamily: 'Montserrat',
        color: '#666',
        marginTop: 4,
    },
    add_album_button: {
        backgroundColor: '#2563EB',
        width: 48,
        height: 48,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#2563EB',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 8,
        elevation: 4,
    },
    add_album_button_text: {
        color: 'white',
        fontSize: 28,
        fontWeight: '300',
    },
    album_card: {
        backgroundColor: 'white',
        borderRadius: 25,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    album_card_image: {
        width: '100%',
        height: 200,
    },
    album_card_content: {
        padding: 16,
    },
    album_card_title: {
        fontSize: 20,
        fontWeight: '600',
        marginBottom: 4,
    },
    album_card_date: {
        fontSize: 14,
        color: '#666',
    }
})