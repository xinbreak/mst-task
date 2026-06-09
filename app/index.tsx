import AsyncStorage from '@react-native-async-storage/async-storage'
import { useRouter } from 'expo-router'
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native'

const { width: SCREEN_WIDTH } = Dimensions.get('window')

export default function OnboardingScreen() {
  const router = useRouter()

  const handleContinue = async () => {
    try {
      const isSubscribed = await AsyncStorage.getItem('isSubscribed')

      if (isSubscribed === 'true') {
        router.replace({ pathname: '/home' })
      } else {
        router.push({ pathname: '/paywall' })
      }
    } catch (error) {
      router.push({ pathname: '/paywall' })
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.title}>WELCOME!</Text>
        <Text style={styles.subtitle}>Рады видеть вас в нашем приложении</Text>
      </View>

      <View style={styles.imageContainer}>
        <Image
          style={styles.image}
          source={require('../assets/images/emoji5.png')}
          resizeMode="contain"
        />
      </View>

      <TouchableOpacity
        style={styles.button}
        activeOpacity={0.8}
        onPress={handleContinue}
      >
        <Text style={styles.buttonText}>Продолжить</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
    justifyContent: 'space-between'
  },
  headerContainer: { alignItems: 'center', marginTop: 20 },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1A1A1A',
    letterSpacing: 1
  },
  subtitle: { fontSize: 16, color: '#666', marginTop: 8, textAlign: 'center' },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20
  },
  image: {
    width: SCREEN_WIDTH * 0.6,
    height: SCREEN_WIDTH * 0.6,
    borderRadius: 24
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginBottom: 20,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3
  },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' }
})
