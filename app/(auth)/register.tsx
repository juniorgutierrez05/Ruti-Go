import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Switch,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Theme } from '@/constants/theme';
import { Svg, Path } from 'react-native-svg';

function GoogleIcon() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24">
      <Path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <Path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <Path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
      <Path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </Svg>
  );
}

function AppleIcon() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="#0f172a">
      <Path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.08-.46-2.07-.48-3.2 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.1.77 1.22-.09 2.31-.8 3.89-.73 2.15.11 3.73 1.22 4.6 2.65-4.48 2.37-3.77 8.36 1.04 10.28H17.05zM12.03 7.25c-.14-2.8 2.22-5.12 4.79-5.25.32 2.94-2.73 5.34-4.79 5.25z" />
    </Svg>
  );
}

export default function RegisterScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [showPassword, setShowPassword] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={[styles.container, { paddingTop: insets.top }]}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Back button */}
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <MaterialIcons name="chevron-left" size={28} color="#0f172a" />
        </TouchableOpacity>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconCircle}>
            <MaterialIcons name="map" size={32} color={Theme.colors.accentRed} />
          </View>
          <Text style={styles.title}>Crear Cuenta</Text>
          <Text style={styles.subtitleText}>Únete a la aventura por el Atlántico</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          {/* Name */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>NOMBRE COMPLETO</Text>
            <View style={styles.inputContainer}>
              <MaterialIcons name="person" size={20} color={Theme.colors.slate400} style={styles.inputIcon} />
              <TextInput
                placeholder="Ej. Juan Pérez"
                placeholderTextColor={Theme.colors.slate400}
                style={styles.input}
              />
            </View>
          </View>

          {/* Email */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>CORREO ELECTRÓNICO</Text>
            <View style={styles.inputContainer}>
              <MaterialIcons name="mail" size={20} color={Theme.colors.slate400} style={styles.inputIcon} />
              <TextInput
                placeholder="tu@correo.com"
                placeholderTextColor={Theme.colors.slate400}
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />
            </View>
          </View>

          {/* Password */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>CONTRASEÑA</Text>
            <View style={styles.inputContainer}>
              <MaterialIcons name="lock" size={20} color={Theme.colors.slate400} style={styles.inputIcon} />
              <TextInput
                placeholder="••••••••"
                placeholderTextColor={Theme.colors.slate400}
                secureTextEntry={!showPassword}
                style={styles.input}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.visibilityBtn}>
                <MaterialIcons
                  name={showPassword ? 'visibility-off' : 'visibility'}
                  size={20}
                  color={Theme.colors.slate400}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Confirm Password */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>CONFIRMAR CONTRASEÑA</Text>
            <View style={styles.inputContainer}>
              <MaterialIcons name="verified-user" size={20} color={Theme.colors.slate400} style={styles.inputIcon} />
              <TextInput
                placeholder="••••••••"
                placeholderTextColor={Theme.colors.slate400}
                secureTextEntry
                style={styles.input}
              />
            </View>
          </View>

          {/* Terms checkbox */}
          <TouchableOpacity
            onPress={() => setTermsAccepted(!termsAccepted)}
            activeOpacity={0.8}
            style={styles.termsRow}
          >
            <View style={[styles.checkbox, termsAccepted && styles.checkboxActive]}>
              {termsAccepted && (
                <MaterialIcons name="check" size={16} color="#FFFFFF" />
              )}
            </View>
            <Text style={styles.termsText}>
              Acepto los{' '}
              <Text style={styles.termsLink}>Términos y condiciones</Text>
              {' '}y la Política de Privacidad.
            </Text>
          </TouchableOpacity>

          {/* CTA */}
          <TouchableOpacity
            onPress={() => router.replace('/(tabs)')}
            activeOpacity={0.85}
            style={styles.ctaButton}
          >
            <Text style={styles.ctaText}>Crear Cuenta</Text>
          </TouchableOpacity>
        </View>

        {/* Divider */}
        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>O REGÍSTRATE CON</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Social */}
        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialButton}>
            <GoogleIcon />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialButton}>
            <AppleIcon />
          </TouchableOpacity>
        </View>

        {/* Login link */}
        <View style={styles.loginArea}>
          <Text style={styles.loginText}>
            ¿Ya tienes cuenta?{' '}
            <Text
              style={styles.loginLink}
              onPress={() => router.push('/(auth)/login')}
            >
              Inicia sesión
            </Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.bgLight,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  backButton: {
    marginTop: 12,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    ...Theme.shadows.sm,
  },
  header: {
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 32,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: 'rgba(255,59,48,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontFamily: Theme.fonts.bold,
    color: '#0f172a',
    letterSpacing: -0.5,
  },
  subtitleText: {
    fontSize: 15,
    fontFamily: Theme.fonts.regular,
    color: Theme.colors.slate500,
    marginTop: 8,
  },
  form: {
    gap: 16,
  },
  fieldGroup: {
    gap: 6,
  },
  label: {
    fontSize: 11,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.slate400,
    letterSpacing: 1,
    marginLeft: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    ...Theme.shadows.sm,
  },
  inputIcon: {
    marginLeft: 16,
    marginRight: 4,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontFamily: Theme.fonts.regular,
    color: '#0f172a',
    paddingVertical: 0,
  },
  visibilityBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginTop: 4,
    paddingHorizontal: 4,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#cbd5e1',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxActive: {
    backgroundColor: Theme.colors.accentRed,
    borderColor: Theme.colors.accentRed,
  },
  termsText: {
    flex: 1,
    fontSize: 14,
    fontFamily: Theme.fonts.regular,
    color: Theme.colors.slate500,
    lineHeight: 20,
  },
  termsLink: {
    color: Theme.colors.accentRed,
    fontFamily: Theme.fonts.semiBold,
  },
  ctaButton: {
    height: 64,
    backgroundColor: Theme.colors.accentRed,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    shadowColor: Theme.colors.accentRed,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  ctaText: {
    fontSize: 18,
    fontFamily: Theme.fonts.bold,
    color: '#FFFFFF',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#e2e8f0',
  },
  dividerText: {
    fontSize: 11,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.slate400,
    paddingHorizontal: 16,
    letterSpacing: 1.5,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 32,
  },
  socialButton: {
    width: 64,
    height: 56,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#f1f5f9',
    ...Theme.shadows.sm,
  },
  loginArea: {
    alignItems: 'center',
    paddingTop: 8,
  },
  loginText: {
    fontSize: 15,
    fontFamily: Theme.fonts.regular,
    color: Theme.colors.slate500,
  },
  loginLink: {
    color: Theme.colors.accentRed,
    fontFamily: Theme.fonts.bold,
  },
});
