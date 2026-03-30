import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const MASK_DIMENSION = width * 0.7;

const ScannerScreen = ({ navigation }) => {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    // Attempt auto-request on mount if not determined
    if (!permission) {
      requestPermission();
    }
  }, [permission]);

  const handleBarcodeScanned = ({ type, data }) => {
    if (scanned) return;
    setScanned(true);
    
    // Validate roughly that it looks like our QR
    // Then navigate to result
    if (data) {
      // Simulate API call check
      const isSuccess = data.length > 5; // Fake logic
      navigation.replace('ScanResult', { 
        code: data.substring(0, 10), 
        success: isSuccess 
      });
    }
  };

  if (!permission) {
    return (
      <View style={styles.container}>
        <Text style={styles.msgText}>Requesting camera permission...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.msgText}>No access to camera</Text>
        <TouchableOpacity style={styles.permButton} onPress={requestPermission}>
          <Text style={styles.permText}>GRANT ACCESSS</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView 
        style={styles.camera} 
        facing="back"
        barcodeScannerSettings={{
          barcodeTypes: ["qr"],
        }}
        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
      >
        <View style={styles.overlay}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
              <Ionicons name="close" size={28} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>SCAN QR</Text>
          </View>

          <View style={styles.maskContainer}>
            <View style={styles.maskFrame}>
              {/* Corner markers */}
              <View style={[styles.corner, styles.tl]} />
              <View style={[styles.corner, styles.tr]} />
              <View style={[styles.corner, styles.bl]} />
              <View style={[styles.corner, styles.br]} />
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.instructionText}>
              Align the QR code within the frame to verify access authority.
            </Text>
          </View>
        </View>
      </CameraView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  camera: {
    flex: 1,
    width: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)', // Creates the translucent dark requirement
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  backBtn: {
    padding: 10,
    marginLeft: -10,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Manrope_700Bold',
    letterSpacing: 4,
    marginLeft: 20,
  },
  maskContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  maskFrame: {
    width: MASK_DIMENSION,
    height: MASK_DIMENSION,
    backgroundColor: 'transparent',
    // The trick to "cut out" the overlay is applying a huge border
    // but in React Native it's easier to just rely on the translucent wrapper 
    // and highlight the center.
  },
  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: '#FFFFFF',
  },
  tl: { top: 0, left: 0, borderTopWidth: 2, borderLeftWidth: 2 },
  tr: { top: 0, right: 0, borderTopWidth: 2, borderRightWidth: 2 },
  bl: { bottom: 0, left: 0, borderBottomWidth: 2, borderLeftWidth: 2 },
  br: { bottom: 0, right: 0, borderBottomWidth: 2, borderRightWidth: 2 },
  footer: {
    padding: 40,
    paddingBottom: 60,
  },
  instructionText: {
    color: '#C6C6C6',
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
    lineHeight: 22,
  },
  msgText: {
    color: '#FFFFFF',
    fontFamily: 'Inter_400Regular',
    marginBottom: 20,
  },
  permButton: {
    padding: 15,
    borderWidth: 1,
    borderColor: '#FFFFFF',
    borderRadius: 4,
  },
  permText: {
    color: '#FFFFFF',
    fontFamily: 'Manrope_700Bold',
    letterSpacing: 2,
    fontSize: 12,
  },
});

export default ScannerScreen;
