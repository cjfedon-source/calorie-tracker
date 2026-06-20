import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

function FoodCard({ name, emoji }) {
  const [caloriesPerOz, setCaloriesPerOz] = useState('');
  const [ounces, setOunces] = useState('');

  const cal = parseFloat(caloriesPerOz) || 0;
  const oz = parseFloat(ounces) || 0;
  const total = cal * oz;
  const hasResult = cal > 0 && oz > 0;

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>
        {emoji}  {name}
      </Text>

      <View style={styles.field}>
        <Text style={styles.fieldLabel}>Calories per oz</Text>
        <TextInput
          style={styles.input}
          keyboardType="decimal-pad"
          returnKeyType="done"
          value={caloriesPerOz}
          onChangeText={setCaloriesPerOz}
          placeholder="0"
          placeholderTextColor="#bbb"
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.fieldLabel}>Ounces consumed</Text>
        <TextInput
          style={styles.input}
          keyboardType="decimal-pad"
          returnKeyType="done"
          value={ounces}
          onChangeText={setOunces}
          placeholder="0"
          placeholderTextColor="#bbb"
        />
      </View>

      <View style={styles.resultRow}>
        <Text style={styles.resultLabel}>Total Calories</Text>
        <Text style={[styles.resultValue, hasResult && styles.resultValueActive]}>
          {hasResult ? total.toFixed(0) : '—'}
        </Text>
      </View>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.header}>Calorie Tracker</Text>
          <Text style={styles.subheader}>Enter calories per oz and amount eaten</Text>

          <FoodCard name="Steak" emoji="🥩" />
          <FoodCard name="Eggs" emoji="🥚" />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f0f2f5',
  },
  flex: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1a1a1a',
    marginTop: 12,
    marginBottom: 4,
  },
  subheader: {
    fontSize: 15,
    color: '#888',
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 18,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  fieldLabel: {
    flex: 1,
    fontSize: 15,
    color: '#555',
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#e0e0e0',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    width: 90,
    textAlign: 'center',
    fontSize: 17,
    color: '#1a1a1a',
    backgroundColor: '#fafafa',
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 14,
    marginTop: 4,
  },
  resultLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  resultValue: {
    fontSize: 26,
    fontWeight: '700',
    color: '#ccc',
  },
  resultValueActive: {
    color: '#e53935',
  },
});
