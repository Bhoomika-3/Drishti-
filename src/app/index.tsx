
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRef, useState } from 'react';
import {
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function HomeScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [cameraOpen, setCameraOpen] = useState(false);
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  const cameraRef = useRef<CameraView>(null);

  async function openCamera() {
    if (!permission?.granted) {
      const result = await requestPermission();
      if (!result.granted) return;
    }
    setPhotoUri(null);
    setCameraOpen(true);
  }

  async function capturePhoto() {
    try {
      const photo = await cameraRef.current?.takePictureAsync();

      if (photo?.uri) {
        setPhotoUri(photo.uri);
      }
    } catch (error) {
      console.log('Photo capture failed:', error);
    }
  }

  if (cameraOpen && photoUri) {
    return (
      <View style={styles.cameraScreen}>
        <Text style={styles.previewTitle}>CAPTURED NOTE</Text>

        <Image
          source={{ uri: photoUri }}
          style={styles.previewImage}
          resizeMode="contain"
        />

        <TouchableOpacity
          style={styles.captureButton}
          onPress={() => setPhotoUri(null)}
        >
          <Text style={styles.buttonText}>RETAKE PHOTO</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => {
            setPhotoUri(null);
            setCameraOpen(false);
          }}
        >
          <Text style={styles.buttonText}>GO BACK</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (cameraOpen) {
    return (
      <View style={styles.cameraScreen}>
        <CameraView
          ref={cameraRef}
          style={styles.cameraPreview}
          facing="back"
        />

        <TouchableOpacity
          style={styles.captureButton}
          onPress={capturePhoto}
        >
          <Text style={styles.buttonText}>CAPTURE NOTE</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setCameraOpen(false)}
        >
          <Text style={styles.buttonText}>GO BACK</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Text style={styles.logo}>◉</Text>
      <Text style={styles.title}>DRISHTI</Text>
      <Text style={styles.subtitle}>Smart Currency Assistant</Text>

      <View style={styles.divider} />

      <Text style={styles.heading}>See currency differently.</Text>

      <Text style={styles.description}>
        Identify Indian currency notes with the help
        of AI and voice assistance.
      </Text>

      <View style={styles.scanCircle}>
        <Text style={styles.camera}>📷</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={openCamera}>
        <Text style={styles.buttonText}>SCAN CURRENCY</Text>
      </TouchableOpacity>

      <Text style={styles.voice}>
        Voice assistance • Easy to use • Accessible
      </Text>

      <Text style={styles.footer}>
        Designed for independence.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FC',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },
  logo: { fontSize: 55, color: '#3156A3' },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#183568',
    letterSpacing: 5,
  },
  subtitle: { fontSize: 15, color: '#66738B', marginTop: 8 },
  divider: {
    width: 65,
    height: 4,
    backgroundColor: '#E5A83B',
    marginVertical: 35,
    borderRadius: 5,
  },
  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#183568',
    textAlign: 'center',
  },
  description: {
    fontSize: 15,
    color: '#66738B',
    textAlign: 'center',
    lineHeight: 23,
    marginTop: 12,
    marginBottom: 35,
  },
  scanCircle: {
    width: 125,
    height: 125,
    borderRadius: 65,
    backgroundColor: '#E7EDFA',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  camera: { fontSize: 55 },
  button: {
    backgroundColor: '#234A91',
    paddingVertical: 18,
    paddingHorizontal: 45,
    borderRadius: 14,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1,
  },
  voice: {
    color: '#66738B',
    fontSize: 12,
    marginTop: 25,
    textAlign: 'center',
  },
  footer: { color: '#8993A5', fontSize: 12, marginTop: 35 },
  cameraScreen: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraPreview: {
    flex: 1,
    width: '100%',
  },
  captureButton: {
    backgroundColor: '#234A91',
    padding: 18,
    paddingHorizontal: 40,
    borderRadius: 14,
    marginBottom: 15,
  },
  backButton: {
    backgroundColor: '#234A91',
    padding: 18,
    paddingHorizontal: 45,
    borderRadius: 14,
    marginBottom: 35,
  },
  previewTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 50,
    marginBottom: 20,
  },
  previewImage: {
    flex: 1,
    width: '90%',
  },
});
