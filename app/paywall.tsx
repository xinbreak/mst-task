import AsyncStorage from '@react-native-async-storage/async-storage'
import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export default function PaywallScreen() {
  const router = useRouter()
  const [selectedPlan, setSelectedPlan] = useState<'month' | 'year'>('year')

  const handlePurchase = async () => {
    try {
      await AsyncStorage.setItem('isSubscribed', 'true')
      Alert.alert('Успешно!', 'Подписка оформлена.', [
        { text: 'ОК', onPress: () => router.replace({ pathname: '/home' }) }
      ])
    } catch (error) {
      Alert.alert('Ошибка', 'Не удалось сохранить покупку')
    }
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.closeButton}
        onPress={() => router.back()}
      >
        <Text style={styles.closeButtonText}>✕</Text>
      </TouchableOpacity>

      <View style={styles.headerContainer}>
        <Text style={styles.title}>Премиум Доступ</Text>
        <Text style={styles.subtitle}>
          Разблокируйте все возможности приложения
        </Text>
      </View>

      <View style={styles.plansContainer}>
        {/* Карточка: 1 Месяц */}
        <TouchableOpacity
          style={[
            styles.planCard,
            selectedPlan === 'month' && styles.selectedPlanCard
          ]}
          onPress={() => setSelectedPlan('month')}
        >
          <View>
            <Text style={styles.planTitle}>1 Месяц</Text>
            <Text style={styles.planPrice}>299 ₽ / мес</Text>
          </View>
          <View
            style={[
              styles.radio,
              selectedPlan === 'month' && styles.selectedRadio
            ]}
          />
        </TouchableOpacity>

        {/* Карточка: 1 Год со скидкой */}
        <TouchableOpacity
          style={[
            styles.planCard,
            selectedPlan === 'year' && styles.selectedPlanCard
          ]}
          onPress={() => setSelectedPlan('year')}
        >
          <View>
            <View style={styles.titleRow}>
              <Text style={styles.planTitle}>1 Год</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>ЭКОНОМИЯ 50%</Text>
              </View>
            </View>

            {/* Ряд с зачеркнутой и актуальной ценой */}
            <View style={styles.priceRow}>
              <Text style={styles.planPrice}>1 790 ₽ / год</Text>
              <Text style={styles.oldPrice}>3 588 ₽</Text>
            </View>
          </View>

          <View
            style={[
              styles.radio,
              selectedPlan === 'year' && styles.selectedRadio
            ]}
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={handlePurchase}>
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
  closeButton: { alignSelf: 'flex-end', padding: 8 },
  closeButtonText: { fontSize: 20, color: '#999' },
  headerContainer: { alignItems: 'center' },
  title: { fontSize: 26, fontWeight: '800', color: '#1A1A1A' },
  subtitle: { fontSize: 15, color: '#666', marginTop: 10, textAlign: 'center' },
  plansContainer: { width: '100%', gap: 16, marginVertical: 20 },
  planCard: {
    width: '100%',
    backgroundColor: '#FFF',
    borderWidth: 2,
    borderColor: '#EAEAEA',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  selectedPlanCard: { borderColor: '#007AFF', backgroundColor: '#F0F7FF' },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  planTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    marginTop: 4
  },
  planPrice: { fontSize: 16, fontWeight: '600', color: '#444' },
  oldPrice: {
    fontSize: 14,
    color: '#999',
    textDecorationLine: 'line-through' // Свойство для зачеркивания текста
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#CCC'
  },
  selectedRadio: { borderColor: '#007AFF', backgroundColor: '#007AFF' },
  badge: {
    backgroundColor: '#E4F9EC', // Светло-зеленый фон для акцента выгоды
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6
  },
  badgeText: { color: '#10B981', fontSize: 10, fontWeight: 'bold' },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center'
  },
  buttonText: { color: '#FFF', fontSize: 16, fontWeight: '600' }
})
