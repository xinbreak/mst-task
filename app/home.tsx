import AsyncStorage from '@react-native-async-storage/async-storage'
import { useRouter } from 'expo-router'
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export default function HomeScreen() {
  const router = useRouter()

  const handleReset = async () => {
    try {
      await AsyncStorage.removeItem('isSubscribed')
      Alert.alert('Сброшено', 'Статус подписки удален.', [
        { onPress: () => router.replace({ pathname: '/' }) }
      ])
    } catch (e) {
      console.error(e)
    }
  }

  // Функция для перехода на экран онбординга
  const handleGoToOnboarding = () => {
    // Замените '/onboarding' на реальный путь к вашему файлу (например, '/welcome')
    router.push({ pathname: '/' }) // Или любой другой существующий путь из вашей структуры
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.emoji}>🎉</Text>
        <Text style={styles.title}>Главный экран</Text>
        <Text style={styles.subtitle}>
          Весь контент успешно разблокирован по вашей подписке!
        </Text>
      </View>

      {/* Контейнер для нижних кнопок управления */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.onboardingButton}
          onPress={handleGoToOnboarding}
        >
          <Text style={styles.onboardingText}>Пройти Onboarding заново</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
          <Text style={styles.resetText}>Сбросить покупку (для теста)</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    padding: 24,
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emoji: { fontSize: 64, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1A1A1A' },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 10,
    paddingHorizontal: 20
  },
  footer: { width: '100%', alignItems: 'center', gap: 8 },
  onboardingButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center'
  },
  onboardingText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  resetButton: { padding: 16 },
  resetText: { color: '#FF3B30', fontSize: 14, fontWeight: '500' }
})
