import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { Header } from '@/components/Header';
import { IconSymbol } from '@/components/ui/IconSymbol';

const QUICK_TEST_SCANS = ['MED001', 'EQP001', 'SUP001', 'MED002', 'EQP002', 'SUP002'];

export default function ScanScreen() {
  const [barcode, setBarcode] = useState('');

  const handleSubmit = () => {
    if (barcode.trim()) {
      alert(`Scanned: ${barcode}`);
      setBarcode('');
    }
  };

  const handleQuickScan = (code: string) => {
    setBarcode(code);
  };

  return (
    <View style={styles.container}>
      <Header />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.cameraContainer}>
          <View style={styles.cameraPlaceholder}>
            <IconSymbol name="camera.fill" size={80} color="#9CA3AF" />
            <Text style={styles.cameraText}>Camera Not Active</Text>
          </View>
          <TouchableOpacity style={styles.cameraButton}>
            <IconSymbol name="camera.fill" size={28} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.manualEntryContainer}>
          <View style={styles.manualEntryHeader}>
            <IconSymbol name="viewfinder" size={24} color="#4F7FFF" />
            <Text style={styles.manualEntryTitle}>Manual Entry</Text>
          </View>
          
          <TextInput
            style={styles.input}
            placeholder="Enter barcode or scan..."
            placeholderTextColor="#9CA3AF"
            value={barcode}
            onChangeText={setBarcode}
            autoCapitalize="characters"
          />

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>Submit Scan</Text>
          </TouchableOpacity>

          <Text style={styles.quickTestTitle}>Quick Test Scans</Text>
          <View style={styles.quickTestGrid}>
            {QUICK_TEST_SCANS.map((code) => (
              <TouchableOpacity
                key={code}
                style={styles.quickTestButton}
                onPress={() => handleQuickScan(code)}>
                <Text style={styles.quickTestText}>{code}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    flex: 1,
  },
  cameraContainer: {
    backgroundColor: '#1F2937',
    height: 400,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  cameraPlaceholder: {
    alignItems: 'center',
  },
  cameraText: {
    color: '#9CA3AF',
    fontSize: 18,
    marginTop: 16,
  },
  cameraButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#4F7FFF',
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  manualEntryContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -24,
    padding: 20,
    paddingBottom: 40,
  },
  manualEntryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  manualEntryTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginLeft: 8,
  },
  input: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#1F2937',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 16,
  },
  submitButton: {
    backgroundColor: '#4F7FFF',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    marginBottom: 24,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  quickTestTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 12,
  },
  quickTestGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickTestButton: {
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    paddingVertical: 16,
    paddingHorizontal: 24,
    minWidth: '30%',
    alignItems: 'center',
  },
  quickTestText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
});
